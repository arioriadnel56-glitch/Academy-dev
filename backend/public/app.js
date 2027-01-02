// Code Master Academy : interface web (sans framework, pour que les élèves puissent la lire).
const app = document.getElementById('app');
const menu = document.getElementById('menu');
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* navigation privée */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* rien */ } },
};
let token = store.get('t');
let S = null; // données de /api/me
let renderId = 0;

const SILHOUETTE = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 90"><rect width="70" height="90" fill="#dfe5f5"/><circle cx="35" cy="34" r="16" fill="#9aa7cc"/><path d="M8 90c2-22 12-32 27-32s25 10 27 32" fill="#9aa7cc"/></svg>');
const CARD_CERT = 'Projet : Ma carte de développeur';
const STATUS = { soumis: ['En relecture', ''], valide: ['Validé', 'ok'], a_revoir: ['À corriger', 'ko'] };

/* ---------- outils ---------- */
async function api(path, body) {
  const r = await fetch('/api/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: body && JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'Connexion au serveur impossible.'), { status: r.status });
  return j;
}
let toastTimer;
function toast(message, ko) {
  const t = document.getElementById('toast');
  t.textContent = message;
  t.className = ko ? 'ko' : '';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.textContent = ''; }, 5000);
}
const fail = e => toast(e.message, true);

// Mise en forme des textes de cours : ```code```, `code`, **gras**, listes et paragraphes.
function md(text = '') {
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  return String(text).split('```').map((part, i) => {
    if (i % 2) return `<pre class="ex"><code>${esc(part.replace(/^[a-z]*\n/, '').replace(/\n$/, ''))}</code></pre>`;
    return part.split(/\n\s*\n/).filter(b => b.trim()).map(block => {
      const lines = block.trim().split('\n');
      // Tableau : chaque ligne commence et finit par « | », la première donne les titres.
      if (lines.length > 1 && lines.every(l => /^\|.*\|$/.test(l))) {
        const rang = (l, t) => `<tr>${l.slice(1, -1).split(' | ').map(c => `<${t}>${inline(c.trim())}</${t}>`).join('')}</tr>`;
        return `<div style="overflow-x:auto"><table class="tc">${rang(lines[0], 'th')}${lines.slice(1).map(l => rang(l, 'td')).join('')}</table></div>`;
      }
      if (lines.every(l => /^- /.test(l))) return `<ul>${lines.map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
      if (lines.every(l => /^\d+\. /.test(l))) return `<ol>${lines.map(l => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
      return `<p>${lines.map(inline).join('<br>')}</p>`;
    }).join('');
  }).join('');
}

/* ---------- aperçu du code ---------- */
// Petit espion ajouté dans l'aperçu (sur la même ligne, pour ne pas décaler les numéros de ligne).
const SPY = "<script>(()=>{const s=(k,t,l)=>parent.postMessage({cma:k,t,l},'*'),f=v=>{try{return typeof v==='object'?JSON.stringify(v):String(v)}catch{return String(v)}};for(const m of['log','warn','error'])console[m]=(...a)=>s(m,a.map(f).join(' '));addEventListener('error',e=>e.message&&s('err',e.message,e.lineno));addEventListener('message',e=>e.data==='cma-print'&&print())})()<\/script>";
function withSpy(code) {
  for (const re of [/<head(\s[^>]*)?>/i, /<!doctype[^>]*>/i]) {
    if (re.test(code)) return code.replace(re, m => m + SPY);
  }
  return SPY + code;
}
const listeners = new Map(); // fenêtre d'aperçu -> fonction qui reçoit ses messages
addEventListener('message', e => { if (e.data?.cma) listeners.get(e.source)?.(e.data); });

/* ---------- coloration (couleurs VS Code) ---------- */
const TOKENS=/(<!--[\s\S]*?(?:-->|$)|\/\*[\s\S]*?(?:\*\/|$)|(?<![:"'\w])\/\/[^\n]*)|((?<![A-Za-zÀ-ÿ])(?:"[^"\n]*"|'[^'\n]*'|`[^`]*`))|(<\/?[a-zA-Z!][\w-]*|\/?>)|\b(const|let|var|function|return|if|else|for|while|new|true|false|null|async|await|class)\b|([\w-]+(?=="))|([a-z-]+(?=\s*:\s))|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%|vw|vh|mm|s)?)/g;
const KINDS=['com','str','tag','mot','att','pro','num'];
function colorize(code){
  let out='',last=0;
  for(const m of code.matchAll(TOKENS)){
    out+=esc(code.slice(last,m.index))+`<span class="t-${KINDS[m.slice(1).findIndex(x=>x!==undefined)]}">${esc(m[0])}</span>`;
    last=m.index+m[0].length;
  }
  return out+esc(code.slice(last))+'\n ';
}

/* ---------- listes de contrôle ---------- */
const checkList = checks => `<ul class="controles">${checks.map(c => `<li>${esc(c[0])}</li>`).join('')}</ul>`;
const tickList = (ul, checks, code) => checks.map((c, i) => {
  const ok = passes(c, code);
  ul.children[i].classList.toggle('ok', ok);
  return ok;
}).every(Boolean);

/* ---------- vue d'ensemble ---------- */
// Heure du téléphone ou de l'ordinateur : « Bonjour » de 5 h à 17 h 59, « Bonsoir » ensuite.
const salut = (heure = new Date().getHours()) => heure >= 5 && heure < 18 ? 'Bonjour' : 'Bonsoir';
const INITIALES = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const cleJour = date => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

// Activité réelle : les dates auxquelles des jours ont été validés.
function activite(semaines = 12) {
  const parJour = new Map();
  for (const d of S.activite) {
    const date = new Date(d);
    parJour.set(cleJour(date), (parJour.get(cleJour(date)) || 0) + 1);
  }
  const debut = new Date();
  debut.setHours(12, 0, 0, 0);
  debut.setDate(debut.getDate() - ((debut.getDay() + 6) % 7) - 7 * (semaines - 1));
  const totaux = Array(semaines).fill(0);
  const cases = [];
  const finDuJour = new Date();
  finDuJour.setHours(23, 59, 59, 999); // aujourd'hui n'est pas « futur », même avant midi
  for (let j = 0; j < 7; j++) for (let w = 0; w < semaines; w++) {
    if (w === 0) cases.push(`<b aria-hidden="true">${INITIALES[j]}</b>`); // début de ligne : le jour
    const date = new Date(debut);
    date.setDate(debut.getDate() + w * 7 + j);
    const n = parJour.get(cleJour(date)) || 0;
    totaux[w] += n;
    cases.push(`<i class="${date > finDuJour ? 'futur' : n > 2 ? 'n3' : n ? 'n' + n : ''}" title="${date.toLocaleDateString('fr')} : ${n} validation${n > 1 ? 's' : ''}"></i>`);
  }
  return { cases: cases.join(''), totaux };
}

function courbe(valeurs) {
  let somme = 0;
  const cumul = valeurs.map(v => (somme += v));
  const avant = S.done.length - somme;
  const max = Math.max(1, avant + somme);
  const points = cumul.map((v, i) => `${(i * 300 / (cumul.length - 1)).toFixed(1)},${(90 - 80 * (avant + v) / max).toFixed(1)}`);
  return `<svg class="courbe" viewBox="0 0 300 96" preserveAspectRatio="none" role="img" aria-label="Jours validés sur les ${valeurs.length} dernières semaines">
    <polygon points="0,96 ${points.join(' ')} 300,96"/><polyline points="${points.join(' ')}"/></svg>`;
}

function tableau() {
  const suite = S.suite;
  const card = S.projects.find(p => p.slug === 'carte-membre');
  const [label, kind] = card ? STATUS[card.status] : ['Pas encore envoyée', ''];
  const niveaux = S.levels.map((level, i) => {
    const jours = S.days.filter(d => d.phase === level.name);
    return { ...level, i, jours, faits: jours.filter(d => S.done.includes(d.day)).length };
  });
  const courant = niveaux.find(n => suite && n.name === suite.phase) || niveaux.at(-1);
  const pct = Math.round(100 * S.done.length / 90);
  const act = activite();
  const semaine = act.totaux.at(-1); // jours validés depuis lundi
  const etats = suite ? [suite.quiz, suite.pratique, false] : [true, true, true];
  const actif = etats.indexOf(false);
  const details = suite ? [suite.quiz ? 'Terminé' : `${suite.lu} partie${suite.lu > 1 ? 's' : ''} sur ${suite.parties + 1}`, suite.pratique ? 'Terminée' : suite.quiz ? 'À faire' : 'Après le cours', suite.pratique ? 'À lancer' : 'Après la pratique'] : ['', '', ''];
  const prochains = S.days.slice(Math.max(0, (suite?.day || 90) - 2), Math.max(0, (suite?.day || 90) - 2) + 7);

  app.innerHTML = `
  <header class="tete">
    <div><h1>${salut()} ${esc(S.user.name.split(' ')[0])}</h1><p class="doux">${suite ? `Jour ${suite.day} sur 90 · ${esc(suite.phase)}` : 'Toutes les leçons ouvertes sont terminées'}${S.user.premium ? ` · <span class="etat premium">Premium${S.user.premium_fin ? ' jusqu’au ' + new Date(S.user.premium_fin).toLocaleDateString('fr') : ''}</span>` : ''}</p></div>
    ${suite ? `<a class="btn" href="#cours/${suite.day}">${S.done.length || suite.lu ? 'Continuer la leçon' : 'Commencer'} →</a>` : ''}
  </header>
  ${S.user.secours ? '' : `<div class="avis carte-secours rangee"><span><b>Crée ton code de secours.</b> Sans lui, en cas de mot de passe perdu, tu devras passer par l’équipe.</span><button type="button" class="sec" data-secours>Créer mon code</button></div>`}

  <section class="bloc flux">
    <h2>${suite ? esc(suite.title) : 'Bravo, tu es à jour'}</h2>
    <div class="flux-grille">
      <ol class="noeuds">
        ${['Cours', 'Pratique', 'Vérification'].map((nom, i) => `<li class="${etats[i] ? 'fait' : i === actif ? 'actif' : 'verrou'}"><i>${etats[i] ? '✓' : i === actif ? i + 1 : '🔒'}</i><span><b>${nom}</b><small>${details[i]}</small></span></li>`).join('')}
      </ol>
      <div class="anneau grand" role="img" aria-label="${S.done.length} jours validés sur 90">
        <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="arc" cx="60" cy="60" r="52" pathLength="100" style="stroke-dasharray:${pct} 100"/></svg>
        <b>${S.done.length}<small>sur 90 jours</small></b>
      </div>
      <div class="tuiles">
        <div class="tuile violet"><span>Badges</span><b>${S.badges}</b></div>
        <div class="tuile vert"><span>${esc(courant.name)}</span><b>${courant.faits}<small> / ${courant.jours.length}</small></b><div class="jauge"><span style="width:${100 * courant.faits / courant.jours.length}%"></span></div></div>
        ${droit('certificats') === 'ok' ? `<div class="tuile nuit"><span>Certificats</span><b>${S.certificates.length}</b></div>` : ''}
      </div>
    </div>
  </section>

  <div class="trio">
    <section class="bloc"><p class="doux petit">Jours validés</p><p class="chiffre">${S.done.length}</p>${courbe(act.totaux)}<p class="doux petit">12 dernières semaines</p></section>
    <section class="bloc"><p class="doux petit">Ton activité</p><p class="chiffre texte">${semaine ? `${semaine} jour${semaine > 1 ? 's' : ''} validé${semaine > 1 ? 's' : ''} cette semaine` : 'Rien encore cette semaine'}</p><div class="chaleur">${act.cases}</div><p class="doux petit legende">12 dernières semaines. Chaque case est une date, verte si tu as validé ce jour-là.</p></section>
    <section class="bloc"><p class="doux petit">Niveaux</p>
      ${niveaux.map(n => `<div class="niveau"><span>${n.open ? '' : '🔒 '}${esc(n.name)}</span><b>${n.faits}/${n.jours.length}</b><div class="jauge violet"><span style="width:${100 * n.faits / n.jours.length}%"></span></div></div>`).join('')}
    </section>
  </div>

  <section class="bloc"><h2>La suite</h2>
    <div class="suite-jours">${prochains.map(d => {
      const fait = S.done.includes(d.day), ici = d.day === suite?.day;
      const contenu = `<small>${fait ? '✓ Validé' : ici ? 'Maintenant' : d.open ? 'Ouvert' : '🔒 Verrouillé'}</small><b>Jour ${d.day}</b><span>${esc(d.title)}</span>`;
      return d.open ? `<a href="#cours/${d.day}" class="${fait ? 'fait' : ici ? 'ici' : ''}">${contenu}</a>` : `<div class="verrou">${contenu}</div>`;
    }).join('')}</div>
  </section>

  <div class="deux">
    <div>${niveaux.map(level => `
        <details class="bloc parcours-niveau" ${level.i === courant.i ? 'open' : ''}>
          <summary><h2>Niveau ${level.i + 1} : ${esc(level.name)}</h2><span class="etat ${level.open ? 'ok' : ''}">${level.open ? `${level.faits} sur ${level.jours.length}` : 'Verrouillé'}</span></summary>
          ${level.open ? '' : `<p class="doux petit">Il faut ${level.need} badges pour l’ouvrir. Tu en as ${S.badges}.</p>
            <progress max="${level.need}" value="${S.badges}" aria-label="Badges vers ce niveau"></progress>
            <p class="rangee" style="margin-top:10px">${boutonPremium()}${S.paiement ? `<button class="sec" data-pay="${level.i}">Débloquer pour ${S.price.toLocaleString('fr')} FCFA</button>` : ''}</p>`}
          <div class="jours">${level.jours.map(d => d.open
            ? `<a href="#cours/${d.day}" class="${S.done.includes(d.day) ? 'fait' : d.day === suite?.day ? 'suite' : ''}" title="${esc(d.title)}">${d.day}</a>`
            : `<span title="${esc(d.title)} (verrouillé)">${d.day}</span>`).join('')}</div>
        </details>`).join('')}
    </div>
    <aside>
      ${S.offrePremium && !S.user.premium && !S.user.is_admin ? `<div class="bloc"><h3>Premium</h3><p>Anatomies des cours et accès sans attendre.</p><button type="button" onclick="premiumSasPay()">Passer premium</button></div>` : ''}
      ${S.groupe ? `<div class="bloc"><h3>La communauté</h3><p>Rejoins les autres apprenants sur WhatsApp.</p>
        <a class="btn" href="${esc(S.groupe)}" target="_blank" rel="noopener">Rejoindre le groupe</a></div>` : ''}
      ${S.memoire?.total ? `<div class="bloc carte-rappel">
        <h3>Ta mémoire</h3>
        <p>${S.memoire.aRevoir ? `<b>${S.memoire.aRevoir} fiche${S.memoire.aRevoir > 1 ? 's' : ''} à revoir</b> aujourd’hui, tirée${S.memoire.aRevoir > 1 ? 's' : ''} de tes propres erreurs.` : `${S.memoire.total} fiche${S.memoire.total > 1 ? 's' : ''} gardée${S.memoire.total > 1 ? 's' : ''}. Rien à revoir aujourd’hui.`}</p>
        <a class="btn sec" href="#memoire">${S.memoire.aRevoir ? 'Réviser' : 'Voir mes fiches'}</a>
      </div>` : ''}
      ${droit('atelier') === 'ferme' ? '' : `<div class="bloc">
        <h3>Ta carte de développeur</h3>
        <p><span class="etat ${kind}">${label}</span></p>
        <img class="cartes-img" src="modele-carte.png" alt="Modèle de la carte">
        <p style="margin-top:14px"><a class="btn sec" href="#atelier">${droit('atelier') !== 'ok' || ferme('carte-membre') ? '🔒 ' : ''}Ouvrir l’atelier</a></p>
      </div>`}
      ${S.done.length ? `<div class="bloc"><h3>Tes badges</h3><div class="badges">${S.done.map(n => `<span title="Badge du jour ${n}">J${n}</span>`).join('')}</div></div>` : ''}
    </aside>
  </div>`;
  $$('[data-pay]').forEach(b => { b.onclick = () => payDialog(Number(b.dataset.pay)); });
  brancherPremium();
  $$('#app [data-secours]').forEach(b => { b.onclick = demanderSecours; });
}

/* ---------- premium, accès réglés par l'équipe, code de secours ---------- */
// « ok », « premium » (réservé) ou « ferme ». Le serveur refuse aussi de son côté.
const droit = k => S.acces?.[SOUS_PAGES[k] || k] || 'ok';
const boutonPremium = () => S.user.premium ? ''
  : S.user.premium_demande ? '<span class="etat">Demande envoyée à l’équipe</span>'
  : '<button type="button" data-premium>Demander le premium</button>';
function brancherPremium() {
  $$('#app [data-premium]').forEach(b => {
    b.onclick = async () => {
      b.disabled = true;
      try {
        const r = await api('premium/demande', {});
        S.user.premium_demande = true;
        $$('#app [data-premium]').forEach(x => { x.outerHTML = boutonPremium(); });
        toast('Demande envoyée.' + (r.contact ? ' Contact : ' + r.contact : ''));
      } catch (e) { b.disabled = false; fail(e); }
    };
  });
}

function ecranAcces(vue) {
  const reserve = droit(vue) === 'premium';
  app.innerHTML = `<h1>${TABS[vue]}</h1><div class="bloc ferme"><div class="bouclier" aria-hidden="true">🔒</div>
    <h2>${reserve ? 'Réservé aux membres premium' : 'Désactivé pour le moment'}</h2>
    <p class="doux">${reserve ? 'C’est l’équipe qui active le premium sur ton compte.' : 'L’équipe a fermé cette partie pour le moment.'}${reserve && S.contact ? '<br>Contact : ' + esc(S.contact) : ''}</p>
    <p class="rangee" style="justify-content:center">${reserve ? boutonPremium() : ''}<a class="btn sec" href="#tableau">Revenir à l’accueil</a></p></div>`;
  brancherPremium();
}

// Créer ou remplacer son code de secours : le mot de passe est redemandé.
function demanderSecours() {
  $('#plus').hidden = true;
  const d = document.createElement('dialog');
  d.innerHTML = `<h2>Code de secours</h2><p class="doux petit">Il te permet de choisir un nouveau mot de passe si tu oublies le tien. Créer un code remplace l’ancien.</p>
    <form><label>Ton mot de passe actuel<input name="password" type="password" autocomplete="current-password" required></label>
    <p class="avis ko" role="alert" hidden></p>
    <div class="rangee"><button>Créer mon code</button><button type="button" class="sec" data-no>Annuler</button></div></form>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  $('[data-no]', d).onclick = () => d.close();
  $('form', d).onsubmit = async e => {
    e.preventDefault();
    const bouton = $('form button', d), info = $('.avis', d);
    bouton.disabled = true;
    try {
      const r = await api('secours', { password: e.target.elements.password.value });
      d.close();
      S.user.secours = true;
      $('.carte-secours')?.remove();
      montrerSecours(r.secours);
    } catch (err) { info.textContent = err.message; info.hidden = false; bouton.disabled = false; }
  };
  d.showModal();
}

function payDialog(level) {
  const d = document.createElement('dialog');
  d.innerHTML = `<h2>Débloquer le niveau ${level + 1}</h2>
    <p><b>${S.price.toLocaleString('fr')} FCFA</b>, une seule fois. Tu paies par Mobile Money ou par carte sur la page sécurisée de SasPay.</p>
    <p class="doux petit">Tu peux aussi attendre : ce niveau s’ouvre gratuitement avec ${S.levels[level].need} badges.</p>
    <div class="rangee"><button data-ok>Payer avec SasPay</button><button class="sec" data-no>Pas maintenant</button></div>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  $('[data-no]', d).onclick = () => d.close();
  $('[data-ok]', d).onclick = async e => {
    e.target.disabled = true;
    try { location.href = (await api('pay/' + level, {})).url; } catch (err) { d.close(); fail(err); }
  };
  d.showModal();
}

/* ---------- atelier carte ---------- */
const cardLink = () => {
  const cert = S.certificates.find(c => c.title === CARD_CERT);
  return location.origin + '/?verifier=' + (cert ? cert.id : 'en-attente');
};
// Date de conception : celle de la validation de la carte, sinon aujourd'hui. Pas d'expiration.
const dateCarte = () => new Date(S?.certificates?.find(c => c.title === CARD_CERT)?.issued_at || Date.now()).toLocaleDateString('fr');
const fillCard = (code, { photo, numero }, link) => code
  // Les cartes écrites avant ce changement n'affichent plus leur expiration.
  .replace(/(\s*·\s*)?(<span>)?Expire le [\d/.]+(<\/span>)?/g, '')
  .replaceAll('{{DATE}}', dateCarte())
  .replaceAll('{{PHOTO}}', photo || SILHOUETTE)
  .replaceAll('{{NUMERO}}', numero)
  .replaceAll('{{LIEN}}', link);

// Ouvre le code dans un cadre invisible de 320 px et mesure si quelque chose dépasse.
function phoneWidth(html) {
  return new Promise(resolve => {
    const f = document.createElement('iframe');
    f.sandbox = 'allow-scripts';
    f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:fixed;left:-9999px;top:0;width:320px;height:600px';
    const finish = w => { listeners.delete(f.contentWindow); f.remove(); resolve(w); };
    f.srcdoc = html + "<script>addEventListener('load',()=>setTimeout(()=>parent.postMessage({cma:'width',t:document.documentElement.scrollWidth},'*'),200))<\/script>";
    document.body.append(f);
    listeners.set(f.contentWindow, m => m.cma === 'width' && finish(m.t));
    setTimeout(() => f.isConnected && finish(null), 5000);
  });
}

// Un projet reste fermé tant que les jours demandés ne sont pas validés.
const ferme = slug => S.done.length < S.prerequis[slug] && !S.projects.some(p => p.slug === slug);
const ecranFerme = (titre, slug) => `<h1>${titre}</h1><div class="bloc ferme"><div class="bouclier" aria-hidden="true">🔒</div>
  <h2>Encore ${S.prerequis[slug] - S.done.length} jours avant d’ouvrir ce projet</h2>
  <p class="doux">Il s’ouvre après ${S.prerequis[slug]} jours validés. Tu en as ${S.done.length}.</p>
  <progress max="${S.prerequis[slug]}" value="${S.done.length}" aria-label="Progression vers ce projet"></progress>
  <p><a class="btn" href="#tableau">Continuer les leçons</a></p></div>`;

// Ce qui manquait au dernier envoi, une ligne par point.
const aCorriger = note => `<div class="avis ko"><b>À corriger :</b><ul class="manques">${String(note || 'Relis les étapes.').split('\n').map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
// Les coches sont un aperçu : voici ce que le serveur fait vraiment au moment de valider.
const CONTROLE_SERVEUR = {
  'carte-membre': 'Le serveur vérifie que chaque règle agit vraiment sur ta carte, que le QR code se crée et que la carte porte le nom de ton compte.',
  portfolio: 'Le serveur ne compte que ce qui est visible et réellement appliqué : texte en commentaire, élément caché, image introuvable, lien vide ou règle CSS inutilisée sont refusés.',
  application: 'Le serveur essaie ton application : il remplit le formulaire, l’envoie, cherche la saisie dans ta liste ou ton tableau et dans localStorage, puis recharge la page.',
};

async function envoyerProjet(slug, build) {
  try {
    if (!build) throw new Error('Crée d’abord un fichier index.html.');
    const rapport = situer(await api('projects/' + slug, { code: build.code }), build);
    S = await api('me');
    await rapportEnFenetre(rapport);
    return rapport.ok;
  } catch (err) { fail(err); }
}

function atelier() {
  if (ferme('carte-membre')) { app.innerHTML = ecranFerme('Atelier : ta carte de développeur', 'carte-membre'); return; }
  const { steps, starter, plan } = S.atelier;
  const sent = S.projects.find(p => p.slug === 'carte-membre');
  const banner = !sent ? '' : {
    soumis: '<div class="avis">Ta carte attend une relecture. Tu peux la vérifier maintenant avec le bouton en bas.</div>',
    valide: '<div class="avis ok">Ta carte est validée. Retrouve-la dans <a href="#certificats">Certificats</a>.</div>',
    a_revoir: aCorriger(sent.note),
  }[sent.status];
  app.innerHTML = `
  <header class="tete"><div><h1>Atelier : ta carte de développeur</h1>
    <p class="doux">Huit étapes, dans l’ordre. Chaque étape ouvre la suivante, et tu écris chaque ligne toi-même.</p></div></header>
  ${banner}
  <div class="pratique">
    <aside class="consigne">
      <details class="bloc"><summary><b>Voir la carte à obtenir</b></summary><img class="cartes-img" src="modele-carte.png" alt="Modèle : recto avec photo et informations, verso avec QR code"></details>
      <details class="bloc" open><summary><b>Comprendre la carte avant de commencer</b></summary>
        <ol>${plan.logique.map(t => `<li>${esc(t)}</li>`).join('')}</ol><h3>Les couleurs</h3>
        ${plan.couleurs.map(([c, t]) => `<p class="rangee"><span style="width:26px;height:26px;border-radius:6px;border:1px solid #8886;background:${c}"></span><code>${c}</code> <span>${esc(t)}</span></p>`).join('')}
      </details>
      ${steps.map((s, i) => `
        <details class="etape" name="etape">
          <summary><i>${i + 1}</i>${esc(s.title)}</summary>
          <div>
            <p>${esc(s.why)}</p>
            <ol>${s.todo.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
            <p class="petit doux">La forme à suivre, à adapter :</p>
            <pre class="ex"><code>${esc(s.sample)}</code></pre>
            <details><summary><b>Anatomie : chaque partie expliquée</b></summary><ul>${s.anatomie.map(([c, t]) => `<li style="margin-bottom:8px"><code style="overflow-wrap:anywhere">${esc(c)}</code><br>${esc(t)}</li>`).join('')}</ul></details>
            <div class="erreur"><b>Piège fréquent</b><div>${esc(s.pitfall)}</div></div>
            ${checkList(s.checks)}
          </div>
        </details>`).join('')}
    </aside>
    <div class="etabli">
      <div class="rangee outils-carte">
        <label class="btn sec">${S.user.photo ? 'Changer ma photo' : 'Ajouter ma photo'}<input type="file" id="photo" accept="image/jpeg,image/png" hidden></label>
        <button type="button" class="sec" id="print">Imprimer ma carte</button>
        <span id="phone" class="etat"></span>
      </div>
      <div id="editeur"></div>
      <p class="doux petit">${CONTROLE_SERVEUR['carte-membre']} Les coches ne sont qu’un aperçu.</p>
      <p class="fin"><button type="button" id="send">Vérifier et valider ma carte</button></p>
    </div>
  </div>`;
  const blocks = $$('.etape'), send = $('#send');
  blocks.forEach(b => $('summary', b).addEventListener('click', e => {
    if (b.classList.contains('verrou')) { e.preventDefault(); toast('Termine d’abord l’étape précédente.', true); }
  }));
  let timer, latest = 0, avant = null;
  const editor = studio($('#editeur'), {
    code: sent?.code || starter,
    draftKey: 'carte',
    transform: code => fillCard(code, S.user, cardLink()),
    onValider: () => { if (send.disabled) toast(sent?.status === 'valide' ? 'Ta carte est déjà validée.' : 'Termine d’abord toutes les étapes.', true); else send.click(); },
    onChange: (code, info) => {
      if (info?.chargement) avant = null;
      const faits = steps.map((s, i) => tickList($('.controles', blocks[i]), s.checks, code));
      const premier = faits.indexOf(false);
      blocks.forEach((b, i) => {
        const verrou = premier >= 0 && i > premier;
        b.classList.toggle('ok', faits[i] && !verrou);
        b.classList.toggle('verrou', verrou);
        if (verrou) b.open = false;
      });
      if (avant !== null && premier !== avant && (premier < 0 || premier > avant)) {
        toast(premier < 0 ? 'Toutes les étapes sont réussies !' : `Étape ${premier} réussie. L’étape ${premier + 1} est ouverte.`);
        if (premier >= 0) blocks[premier].open = true;
      }
      avant = premier;
      send.disabled = premier >= 0 || sent?.status === 'valide';
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const badge = $('#phone');
        if (!badge) return;
        if (!/class="carte/.test(code)) { badge.textContent = ''; return; }
        const run = ++latest;
        const width = await phoneWidth(fillCard(editor.apercu, S.user, cardLink()));
        if (run !== latest || width === null) return;
        badge.className = 'etat ' + (width <= 320 ? 'ok' : 'ko');
        badge.textContent = width <= 320 ? 'Téléphone : rien ne dépasse' : `Téléphone : ça dépasse de ${width - 320} px`;
      }, 900);
    },
  });
  (blocks[avant > 0 ? avant : 0]).open = true;
  $('#photo').onchange = async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      S.user.photo = await resizePhoto(file);
      await api('photo', { photo: S.user.photo });
      editor.run();
      toast('Photo enregistrée. Elle apparaît partout où tu écris {{PHOTO}}.');
    } catch (err) { fail(err); }
  };
  $('#print').onclick = () => editor.frame.contentWindow.postMessage('cma-print', '*');
  send.onclick = async () => {
    send.disabled = true;
    const width = await phoneWidth(fillCard(editor.apercu, S.user, cardLink()));
    if (width > 320) rapportEnFenetre({ ok: false, criteres: [{ titre: `Sur téléphone, la carte dépasse de ${width - 320} px`, ok: false, conseil: 'Vérifie width: 100%, max-width et box-sizing: border-box.' }] });
    else if (await envoyerProjet('carte-membre', editor.construire(), editor) && location.hash === '#atelier') return atelier();
    // La liste des manques reste affichée au-dessus de l’éditeur, même la fenêtre fermée.
    const envoi = S.projects.find(p => p.slug === 'carte-membre');
    if (send.isConnected && envoi?.status === 'a_revoir') { $('#app .avis')?.remove(); $('#app .pratique').insertAdjacentHTML('beforebegin', aCorriger(envoi.note)); }
    send.disabled = false;
  };
}

// Recadre la photo au format 7 × 9 et la réduit avant l'envoi.
async function resizePhoto(file) {
  const image = await createImageBitmap(file).catch(() => { throw new Error('Cette image est illisible.'); });
  const canvas = Object.assign(document.createElement('canvas'), { width: 350, height: 450 });
  const scale = Math.max(350 / image.width, 450 / image.height);
  canvas.getContext('2d').drawImage(image, (350 - image.width * scale) / 2, (450 - image.height * scale) / 2, image.width * scale, image.height * scale);
  return canvas.toDataURL('image/jpeg', 0.82);
}

/* ---------- autres projets ---------- */
function projets(slug = 'portfolio') {
  const others = Object.entries(S.projectsList).filter(([k]) => k !== 'carte-membre');
  const sent = S.projects.find(p => p.slug === slug);
  const [label, kind] = sent ? STATUS[sent.status] : ['Pas encore envoyé', ''];
  const onglets = `<p class="rangee">${others.map(([k, t]) => `<button type="button" class="${k === slug ? '' : 'sec'}" data-slug="${k}">${ferme(k) ? '🔒 ' : ''}${esc(t)}</button>`).join('')}${droit('atelier') === 'ferme' ? '' : `<a class="btn sec" href="#atelier">${droit('atelier') !== 'ok' || ferme('carte-membre') ? '🔒 ' : ''}Ma carte de développeur</a>`}</p>`;
  if (ferme(slug)) {
    app.innerHTML = ecranFerme('Projets', slug).replace('</h1>', '</h1>' + onglets);
  } else {
    app.innerHTML = `
    <header class="tete"><div><h1>Projets</h1><p><span class="etat ${kind}">${label}</span></p></div></header>
    ${onglets}
    ${sent?.note ? aCorriger(sent.note) : ''}
    <div class="pratique">
      <aside class="consigne"><section class="bloc"><h3>Pour valider ce projet</h3><ul class="controles">${S.criteres[slug].map(c => `<li>${esc(c[0])}</li>`).join('')}</ul><p class="doux petit">${CONTROLE_SERVEUR[slug]} Les coches ne sont qu’un aperçu.</p></section></aside>
      <div class="etabli"><div id="editeur"></div><p class="fin"><button type="button" id="send">Vérifier et valider mon projet</button></p></div>
    </div>`;
    const list = $('.consigne .controles');
    const send = $('#send');
    const editor = studio($('#editeur'), {
      code: sent?.code || '<!doctype html>\n<html lang="fr">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Mon projet</title>\n</head>\n<body>\n  <h1>Mon projet</h1>\n</body>\n</html>',
      draftKey: 'projet-' + slug,
      onChange: code => tickList(list, S.criteres[slug], code),
      onValider: () => { if (send.disabled) toast('Ce projet est déjà validé.', true); else send.click(); },
    });
    send.disabled = sent?.status === 'valide';
    send.onclick = async () => {
      send.disabled = true;
      await envoyerProjet(slug, editor.construire());
      if (location.hash.startsWith('#projets')) projets(slug);
    };
  }
  $$('[data-slug]').forEach(b => { b.onclick = () => projets(b.dataset.slug); });
}

/* ---------- guide des erreurs ---------- */
function erreurs(language = 'HTML') {
  app.innerHTML = `
  <h1>Lire les erreurs</h1>
  <div class="bloc">${md('Une erreur n’est pas un échec, c’est une indication. Quatre gestes, toujours dans cet ordre :\n\n1. Lis le message en entier, à commencer par son type (`SyntaxError`, `TypeError`…).\n2. Va à la ligne indiquée, puis regarde aussi la ligne juste avant.\n3. Corrige **la première** erreur seulement, puis relance : les suivantes disparaissent souvent avec elle.\n4. Si tu es bloqué, affiche tes valeurs avec `console.log` juste avant la ligne qui casse.')}</div>
  <p class="rangee">${[...new Set(GUIDE.map(g => g[0]))].map(l => `<button class="${l === language ? '' : 'sec'}" data-lang="${l}">${l}</button>`).join('')}</p>
  <div class="grille">${GUIDE.filter(g => g[0] === language).map(([, sign, cause, fix]) => `<div class="erreur"><b>${esc(sign)}</b><div><p>${esc(cause)}</p><strong>Pour corriger :</strong> ${esc(fix)}</div></div>`).join('')}</div>`;
  $$('[data-lang]').forEach(b => { b.onclick = () => erreurs(b.dataset.lang); });
}

/* ---------- certificats ---------- */
function certificats() {
  const card = S.projects.find(p => p.slug === 'carte-membre' && p.status === 'valide');
  app.innerHTML = `
  <h1>Certificats</h1>
  ${card ? `<section class="bloc"><h2>Ma carte, codée par moi</h2><iframe class="ma-carte" title="Ma carte de développeur" sandbox="allow-scripts allow-modals"></iframe><p class="sans-impression"><button id="print-card">Imprimer ma carte</button></p></section>` : ''}
  <div class="grille">${S.certificates.map(c => `
    <article class="diplome">
      <p class="doux">Code Master Academy certifie que</p>
      <h2>${esc(S.user.name)}</h2>
      <p>a validé</p>
      <h3>${esc(c.title)}</h3>
      <p class="doux petit">le ${new Date(c.issued_at).toLocaleDateString('fr')}</p>
      <p class="petit sans-impression"><a href="?verifier=${esc(c.id)}">Page de vérification</a></p>
      <p class="petit doux" style="overflow-wrap:anywhere;margin:0">${esc(location.origin)}/?verifier=${esc(c.id)}</p>
    </article>`).join('') || '<div class="bloc"><h3>Aucun certificat pour le moment</h3><p>Termine tous les jours d’un niveau, ou fais valider un projet, pour obtenir le premier.</p><a class="btn" href="#tableau">Continuer les leçons</a></div>'}
  </div>
  ${S.certificates.length ? '<button class="sec sans-impression" onclick="print()">Imprimer les certificats</button>' : ''}`;
  if (card) {
    const frame = $('.ma-carte');
    frame.srcdoc = withSpy(fillCard(Fichiers.sansRenvois(card.code), S.user, cardLink()));
    $('#print-card').onclick = () => frame.contentWindow.postMessage('cma-print', '*');
  }
}

/* ---------- relecture (équipe) ---------- */
async function relecture() {
  app.innerHTML = '<h1>Projets à relire</h1><div id="list"><p class="doux">Chargement…</p></div>';
  const rows = await api('admin/projects');
  const list = $('#list');
  if (!list) return;
  list.innerHTML = rows.length ? '' : '<div class="bloc">Aucun projet en attente.</div>';
  for (const p of rows) {
    const block = document.createElement('section');
    block.className = 'bloc';
    block.innerHTML = `<h2>${esc(p.name)} : ${esc(p.title)}</h2><p class="doux petit">${esc(p.numero)}</p>
      <div class="studio"><pre class="ex" style="max-height:420px"><code>${esc(p.code)}</code></pre><iframe class="apercu" style="height:420px" sandbox="allow-scripts" title="Rendu"></iframe></div>
      <label>Commentaire pour l’élève (obligatoire pour demander une correction)<textarea class="champ" rows="2"></textarea></label>
      <div class="rangee"><button data-ok>Valider</button><button class="sec" data-no>Demander une correction</button></div>`;
    list.append(block);
    $('iframe', block).srcdoc = fillCard(Fichiers.sansRenvois(p.code), p, location.origin + '/?verifier=en-attente');
    const review = async approve => {
      try {
        await api('admin/review', { user_id: p.user_id, slug: p.slug, approve, note: $('textarea', block).value });
        block.remove();
        toast(approve ? 'Projet validé.' : 'Correction demandée.');
      } catch (err) { fail(err); }
    };
    $('[data-ok]', block).onclick = () => review(true);
    $('[data-no]', block).onclick = () => review(false);
  }
}

/* ---------- vérification publique ---------- */
async function verification(id) {
  menu.innerHTML = '';
  app.innerHTML = '<p class="doux">Vérification…</p>';
  let html;
  if (id === 'en-attente') {
    html = '<div class="bloc"><span class="etat ko">Non vérifiée</span><h1 style="margin-top:12px">Carte pas encore validée</h1><p>Cette carte n’a pas encore été relue par l’académie.</p></div>';
  } else {
    try {
      const c = await api('verify/' + encodeURIComponent(id));
      const jour = d => new Date(d).toLocaleDateString('fr');
      const phases = [...new Set(c.parcours.map(l => l.phase))];
      html = `<article class="diplome"><p><span class="etat ok">Authentique</span></p>
        ${c.photo ? `<img src="${esc(c.photo)}" alt="Photo du titulaire" style="width:110px;border-radius:10px">` : ''}
        <h1>${esc(c.name)}</h1><p class="doux">Membre ${esc(c.numero)}</p><h3>${esc(c.title)}</h3><p>Délivré par Code Master Academy le ${jour(c.issued_at)}</p><p class="petit doux">Ce document n’est pas une pièce d’identité de l’État.</p></article>
        <section class="bloc"><h2>Parcours suivi</h2><p><b>${c.parcours.length}</b> jours validés sur ${c.total}</p>
        ${phases.map(p => `<h3>${esc(p)}</h3><ul>${c.parcours.filter(l => l.phase === p).map(l => `<li>Jour ${l.day} : ${esc(l.title)} <small class="doux">(${jour(l.date)})</small></li>`).join('')}</ul>`).join('')}
        <h3>Projets et certificats</h3><ul>${c.certificats.map(x => `<li>${esc(x.title)} <small class="doux">(${jour(x.issued_at)})</small></li>`).join('')}</ul></section>`;
    } catch (e) {
      html = `<div class="bloc"><span class="etat ko">Introuvable</span><h1 style="margin-top:12px">Vérification impossible</h1><p>${esc(e.message)}</p></div>`;
    }
  }
  app.innerHTML = `<div style="max-width:560px;margin:auto">${html}<p style="margin-top:18px"><a href="/">Aller à Code Master Academy</a></p></div>`;
}

/* ---------- navigation ---------- */
const TABS = { tableau: 'Vue d’ensemble', cours: 'Leçon', atelier: 'Atelier carte', projets: 'Projets', missions: 'Missions VS Code', erreurs: 'Erreurs', memoire: 'Mémoire', certificats: 'Certificats', github: 'Atelier GitHub', meilleurs: 'Meilleurs', dictionnaire: 'Dictionnaire', frameworks: 'Frameworks', communication: 'Communication', reglages: 'Réglages', 'admin-paiements': 'Paiements', relecture: 'Relecture', 'admin-dico': 'Gestion Dico' };
const ADMIN_TABS = ['reglages', 'admin-paiements', 'relecture', 'admin-dico'];
// Pages rangées à l'intérieur d'une section : pas d'entrée propre dans le menu.
const SOUS_PAGES = { frameworks: 'dictionnaire', communication: 'dictionnaire' };
const ICONES = {
  tableau: '<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>',
  cours: '<path d="M12 6c-2-2-6-2-9-1v14c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1zv14"/>',
  dictionnaire: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13M9 8h6M9 12h4"/>',
  frameworks: '<path d="M12 3l8 4.5-8 4.5-8-4.5L12 3zM4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5"/>',
  communication: '<path d="M4 5h16v11H9l-5 4V5zM8 9h8M8 12h5"/>',
  atelier: '<path d="M3 5h18v14H3zM7 10h4M7 14h8"/>',
  projets: '<path d="M3 7h7l2 2h9v10H3z"/>',
  missions: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  erreurs: '<path d="M12 4l9 16H3zM12 10v4M12 17v.5"/>',
  memoire: '<path d="M6 3h12v18l-6-4-6 4zM9 8h6M9 11h4"/>',
  certificats: '<path d="M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM9 14l-2 7 5-3 5 3-2-7"/>',
  github: '<path d="M6 4v12M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8c0 5-6 5-12 8"/>',
  meilleurs: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4M17 6h3c0 3-1 4-3 4M12 14v4M8 20h8"/>',
  relecture: '<path d="M4 12l5 5L20 6"/>',
  'admin-paiements': '<path d="M3 6h18v12H3zM3 10h18M7 15h4"/>',
  reglages: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4"/>',
  secours: '<path d="M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 12l8-8M16 7l3 3"/>',
  'admin-dico': '<path d="M12 3l8 4v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4zM9 12l2 2 4-4"/>',
  sortir: '<path d="M10 4H4v16h6M15 8l4 4-4 4M19 12H9"/>',
  plus: '<path d="M5 12h.5M12 12h.5M19 12h.5"/>',
};
const icone = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONES[k]}</svg>`;

function deconnexion() {
  store.del('t'); token = null; S = null;
  $('#plus').hidden = true;
  history.replaceState(null, '', location.pathname);
  accueil('login');
}

// Barre de gauche sur ordinateur, barre du bas sur téléphone.
function coque(view) {
  const jour = S.suite?.day || 90;
  // Ce que l'équipe a désactivé disparaît du menu ; le réservé garde un cadenas.
  const cles = Object.keys(TABS).filter(k => !SOUS_PAGES[k] && (ADMIN_TABS.includes(k) ? S.user.is_admin : droit(k) !== 'ferme'));
  const section = SOUS_PAGES[view] || view;
  const verrou = k => (!ADMIN_TABS.includes(k) && droit(k) === 'premium') || (k === 'atelier' && ferme('carte-membre')) || (k === 'projets' && ferme('portfolio'));
  const aRevoir = S.memoire?.aRevoir || 0;
  const pastille = k => k === 'memoire' && aRevoir ? `<em class="compte" aria-label="${aRevoir} à revoir">${aRevoir}</em>`
    : k === 'reglages' && S.demandes ? `<em class="compte" aria-label="${S.demandes} demandes en attente">${S.demandes}</em>` : '';
  const lien = (k, nom = TABS[k]) => `<a href="#${k === 'cours' ? 'cours/' + jour : k}" ${k === section ? 'aria-current="page"' : ''}>${icone(k)}<span>${nom}</span>${verrou(k) ? '<em aria-label="verrouillé">🔒</em>' : ''}${pastille(k)}</a>`;
  const sortir = `<button type="button" data-secours>${icone('secours')}<span>Code de secours</span></button><button type="button" data-sortir>${icone('sortir')}<span>Se déconnecter</span></button>`;
  const etudiantCles = cles.filter(k => !ADMIN_TABS.includes(k));
  const adminCles = cles.filter(k => ADMIN_TABS.includes(k));
  const legal = '<p class="liens-legaux"><a href="licence.html" target="_blank" rel="noopener">Conditions</a> · <a href="confidentialite.html" target="_blank" rel="noopener">Confidentialité</a> · <a href="cookies.html" target="_blank" rel="noopener">Cookies</a></p>';
  menu.innerHTML = etudiantCles.map(k => (k === 'dictionnaire' ? '<div class="nav-sep"></div>' : '') + lien(k)).join('')
    + (adminCles.length ? `<div class="nav-sep">Administration</div>` + adminCles.map(k => lien(k)).join('') : '')
    + sortir;
  $('#membre').innerHTML = `<div class="carte-membre"><span>Membre</span><b>${S.done.length}<small> / 90 jours</small></b><p>${esc(S.user.numero)}</p></div>
    <div class="moi">${S.user.photo ? `<img src="${esc(S.user.photo)}" alt="">` : `<i>${esc(S.user.name[0].toUpperCase())}</i>`}<span><b>${esc(S.user.name)}</b><small>${S.badges} badge${S.badges > 1 ? 's' : ''}</small></span></div>${legal}`;
  const bas = ['tableau', 'cours', 'atelier', 'projets'].filter(k => cles.includes(k));
  const courts = { tableau: 'Accueil', atelier: 'Atelier' };
  $('#bas').innerHTML = bas.map(k => lien(k, courts[k])).join('') + `<button type="button" id="voir-plus" aria-expanded="false" ${bas.includes(section) ? '' : 'class="actif"'}>${icone('plus')}<span>Plus</span></button>`;
  const plus = $('#plus');
  plus.hidden = true;
  plus.innerHTML = cles.filter(k => !bas.includes(k)).map(k => lien(k)).join('') + sortir + legal;
  $('#voir-plus').classList.toggle('a-voir', aRevoir > 0 || !!S.demandes);
  $('#voir-plus').onclick = e => { plus.hidden = !plus.hidden; e.currentTarget.setAttribute('aria-expanded', !plus.hidden); };
  $$('[data-sortir]').forEach(b => { b.onclick = deconnexion; });
  $$('#menu [data-secours], #plus [data-secours]').forEach(b => { b.onclick = demanderSecours; });
}

/* ---------- les meilleurs de l'académie ---------- */
const lienSur = l => l ? `<a href="${esc(l).replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer">Voir son réseau</a>` : '';
async function meilleurs() {
  const { me, leaders } = await api('leaders');
  const talents = S.user.is_admin ? await api('admin/talents') : null;
  app.innerHTML = `<h1>Les meilleurs de l’académie</h1>
  <p class="doux">Les élèves qui ont validé les 90 jours.</p>
  <div class="talents">${leaders.map(l => `<article class="bloc">${l.photo ? `<img src="${l.photo}" alt="">` : ''}<h3>${esc(l.name)}</h3>${lienSur(l.lien)}</article>`).join('') || '<p>Personne pour le moment. Sois le premier.</p>'}</div>
  ${me.diplome ? `<form class="bloc" id="profil"><h2>Mon profil de diplômé</h2>
    <label>Ma photo<input type="file" accept="image/*" id="photo"></label>
    <label>Lien vers mon réseau (LinkedIn, GitHub…)<input name="lien" type="url" value="${esc(me.lien || '').replace(/"/g, '&quot;')}"></label>
    <label><input type="checkbox" name="public_profile" ${me.public_profile ? 'checked' : ''}> J’accepte que mon nom, ma photo et mon lien soient affichés ici</label>
    <label><input type="checkbox" name="contact_ok" ${me.contact_ok ? 'checked' : ''}> J’accepte que l’équipe me contacte, par le lien de mon réseau, pour une collaboration</label>
    <button>Enregistrer</button></form>` : `<div class="bloc"><p>Encore ${90 - S.done.length} jours pour entrer dans ce classement.</p></div>`}
  ${talents ? `<section class="bloc"><h2>À contacter (admin)</h2>${talents.map(t => `<p><b>${esc(t.name)}</b> · ${lienSur(t.lien) || '<span class="doux">aucun lien renseigné</span>'}</p>`).join('') || '<p>Aucun diplômé disponible.</p>'}</section>` : ''}`;
  if (!me.diplome) return;
  $('#photo').onchange = async e => {
    try { await api('photo', { photo: await resizePhoto(e.target.files[0]) }); S = await api('me'); toast('Photo enregistrée.'); } catch (err) { fail(err); }
  };
  $('#profil').onsubmit = async e => {
    e.preventDefault();
    const f = e.target.elements;
    try { await api('leaders', { lien: f.lien.value, public_profile: f.public_profile.checked, contact_ok: f.contact_ok.checked }); toast('Profil enregistré.'); meilleurs(); } catch (err) { fail(err); }
  };
}

async function render() {
  const id = ++renderId;
  listeners.clear();
  const query = new URLSearchParams(location.search);
  if (query.get('verifier')) return verification(query.get('verifier'));
  if (!token) return accueil();
  try {
    if (!S) {
      const back = query.get('paiement') === 'retour';
      const check = await api('pay-check', {}).catch(() => null);
      S = await api('me');
      if (check?.paid) toast('Paiement confirmé : ton niveau est ouvert.');
      else if (back) toast('Paiement pas encore confirmé. Recharge la page dans un instant.');
      if (back) history.replaceState(null, '', location.pathname + location.hash);
    } else {
      // Relu à chaque écran, pour afficher les derniers résultats. Sans réseau, on garde les précédents.
      S = await api('me').catch(e => { if (e.status === 401) throw e; return S; });
    }
  } catch (e) {
    if (e.status === 401) { token = null; store.del('t'); return accueil('login'); }
    app.innerHTML = `<div class="bloc"><h2>Impossible de charger ton espace</h2><p>${esc(e.message)}</p><button onclick="render()">Réessayer</button></div>`;
    return;
  }
  if (id !== renderId) return;
  const [view = 'tableau', arg] = location.hash.slice(1).split('/');
  const vue = TABS[view] && (S.user.is_admin || !ADMIN_TABS.includes(view)) ? view : 'tableau';
  if (S.bloque) return ecranPaiement();
  coque(vue);
  scrollTo(0, 0);
  if (!ADMIN_TABS.includes(vue) && droit(vue) !== 'ok') return ecranAcces(vue);
  const views = { 'admin-paiements': () => (S.user.is_admin ? adminPaiements(id, []) : tableau()), reglages, tableau, atelier, projets: () => projets(), erreurs: () => erreurs(), memoire: () => Memoire.page(), certificats, meilleurs, missions: () => missionsPage(app), github: atelierGitHub, cours: () => cours(Number(arg) || S.suite?.day || 1, id), dictionnaire: () => Dico.viewDictionnaire(arg), frameworks: () => coursFrameworks(), communication: () => Dico.viewCommunication(), 'admin-dico': () => Dico.viewAdminDico(), relecture };
  try { await views[vue](); } catch (e) { fail(e); }
}
// Met à jour le tableau de bord déjà affiché, sans recharger la page.
async function actualiser() {
  const surTableau = () => token && S && $('.noeuds');
  if (!surTableau()) return;
  const neuf = await api('me').catch(() => null);
  if (!neuf || !surTableau()) return;
  if (JSON.stringify(neuf) === JSON.stringify(S) && $('.tete h1').textContent.startsWith(salut())) return;
  S = neuf;
  coque('tableau');
  tableau();
}
// Retour sur l'onglet ou dans l'application (avancée faite ailleurs, sur le téléphone par exemple).
document.addEventListener('visibilitychange', () => { if (!document.hidden) actualiser(); });
addEventListener('pageshow', e => { if (e.persisted) actualiser(); });
addEventListener('hashchange', render);
render();
