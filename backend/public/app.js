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

/* ---------- éditeur ---------- */
function studio(root, { code, draftKey, transform = c => c, noPaste = false, preview = true, onChange = () => {} }) {
  const key = draftKey && `draft:${S.user.id}:${draftKey}`;
  root.innerHTML = `
    <div class="onglet"><i></i><i></i><i></i><span>index.html</span></div>
    <div class="editeur"><pre aria-hidden="true"></pre><div class="zone"><pre class="hl" aria-hidden="true"></pre><textarea wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Ton code"></textarea></div></div>
    <div class="barre">
      <span class="petit doux">${preview ? 'Ctrl + Entrée pour exécuter' : 'Exécute ce code sur ton ordinateur.'}</span>
      <span class="rangee">${preview ? '<button type="button" class="sec" data-tel>Voir en grand</button><button type="button" data-run>Exécuter</button>' : ''}</span>
    </div>
    <ul class="journal" aria-live="polite"></ul>
    ${preview ? '<div class="telephone"><iframe class="apercu" sandbox="allow-scripts allow-modals" title="Aperçu de ton code"></iframe></div>' : ''}`;
  const area = $('textarea', root), gutter = $('pre', root), frame = $('iframe', root), journal = $('.journal', root), hl = $('.hl', root);
  area.value = (key && store.get(key)) || code;

  const log = (text, kind = '', help = '') => {
    if (journal.children.length > 40) return;
    const li = document.createElement('li');
    li.className = kind;
    li.textContent = text;
    if (help) li.insertAdjacentHTML('beforeend', `<small>${esc(help)}</small>`);
    journal.append(li);
  };
  const numbers = () => {
    gutter.textContent = area.value.split('\n').map((_, i) => i + 1).join('\n');
    gutter.scrollTop = area.scrollTop;
    hl.innerHTML = colorize(area.value);
    scroll();
  };
  function scroll() { gutter.scrollTop = hl.scrollTop = area.scrollTop; hl.scrollLeft = area.scrollLeft; }
  function run() {
    journal.innerHTML = '';
    if (!preview) return;
    for (const [line, message] of diagnose(area.value)) log(`Ligne ${line} : ${message}`, 'err');
    frame.srcdoc = withSpy(transform(area.value));
    listeners.set(frame.contentWindow, m => {
      if (m.cma === 'err') log(`Ligne ${m.l} : ${m.t}`, 'err', explainJs(m.t));
      else log('console : ' + m.t, m.cma === 'error' ? 'err' : '');
    });
  }
  let timer;
  function changed() {
    numbers();
    if (key) store.set(key, area.value);
    onChange(area.value);
    clearTimeout(timer);
    // Pas d'exécution automatique avec une boucle ou une boîte de dialogue : on attend le bouton.
    if (!/\b(for|while)\s*\(|\bdo\s*\{|\b(alert|prompt|confirm)\s*\(/.test(area.value)) timer = setTimeout(run, 600);
  }
  area.addEventListener('input', changed);
  area.addEventListener('scroll', scroll);
  let escaped = false;
  area.addEventListener('keydown', e => {
    if (e.key === 'Escape') { escaped = true; return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
    if (e.key === 'Tab' && !e.shiftKey && !escaped) { e.preventDefault(); document.execCommand('insertText', false, '  '); }
    if (e.key === 'Enter' && !e.ctrlKey) {
      e.preventDefault();
      const before = area.value.slice(0, area.selectionStart).split('\n').pop();
      document.execCommand('insertText', false, '\n' + before.match(/^\s*/)[0]);
    }
    escaped = false;
  });
  if (noPaste) {
    // L'élève écrit à la main. Il peut toujours déplacer ses propres lignes (copier/couper dans l'éditeur).
    let own = '';
    const remember = () => { own = area.value.slice(area.selectionStart, area.selectionEnd).replace(/\r/g, ''); };
    area.addEventListener('copy', remember);
    area.addEventListener('cut', remember);
    const refuse = e => {
      const text = (e.clipboardData || e.dataTransfer).getData('text').replace(/\r/g, '');
      if (text !== own) { e.preventDefault(); toast('Ici, tu écris le code à la main. C’est comme ça qu’il rentre.'); }
    };
    area.addEventListener('paste', refuse);
    area.addEventListener('drop', refuse);
  }
  $('[data-run]', root)?.addEventListener('click', run);
  $('[data-tel]', root)?.addEventListener('click', e => {
    const large = frame.parentElement.classList.toggle('large');
    e.target.textContent = large ? 'Voir en téléphone' : 'Voir en grand';
    run();
  });
  numbers();
  onChange(area.value);
  run();
  return { get value() { return area.value; }, run, frame, log, forget: () => key && store.del(key) };
}

const checkList = checks => `<ul class="controles">${checks.map(c => `<li>${esc(c[0])}</li>`).join('')}</ul>`;
const tickList = (ul, checks, code) => checks.map((c, i) => {
  const ok = passes(c, code);
  ul.children[i].classList.toggle('ok', ok);
  return ok;
}).every(Boolean);

/* ---------- accueil ---------- */
function accueil(mode = 'register') {
  menu.innerHTML = '';
  const signup = mode === 'register';
  app.innerHTML = `
  <div class="entree">
    <p class="doux">$ cma start --jours 90</p>
    <h1>${signup ? 'Créez votre compte' : 'Reconnectez-vous'}</h1>
    <div class="bloc">
      <form id="acces">
        ${signup ? '<label>Nom complet<input name="name" autocomplete="name" required></label>' : ''}
        <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
        <label>Mot de passe ${signup ? '(8 caractères minimum)' : ''}<input name="password" type="password" minlength="${signup ? 8 : 1}" autocomplete="${signup ? 'new-password' : 'current-password'}" required></label>
        <p class="avis ko" hidden></p>
        <button>${signup ? 'Créer mon compte' : 'Se connecter'}</button>
      </form>
      <p><a href="#" data-mode="${signup ? 'login' : 'register'}">${signup ? 'J’ai déjà un compte' : 'Créer un nouveau compte'}</a></p>
      ${signup ? '' : '<p><a href="#" id="oubli">Mot de passe oublié ?</a></p>'}
      <details><summary>Vérifier une carte</summary>
        <form method="get" action="/"><label>Code de vérification<input name="verifier" required></label><button class="sec">Vérifier</button></form>
      </details>
    </div>
  </div>`;
  $$('[data-mode]').forEach(b => { b.onclick = e => { e.preventDefault(); accueil(b.dataset.mode); }; });
  if ($('#oubli')) $('#oubli').onclick = e => { e.preventDefault(); motDePasseOublie(); };
  $('form').onsubmit = async e => {
    e.preventDefault();
    const button = $('form button'), error = $('form .avis');
    button.disabled = true;
    try {
      const r = await api(mode, Object.fromEntries(new FormData(e.target)));
      if (!r.token) { error.textContent = r.message; error.hidden = false; return; }
      token = r.token;
      store.set('t', token);
      S = null;
      location.hash === '#tableau' ? render() : (location.hash = '#tableau');
    } catch (err) {
      error.textContent = err.message;
      error.hidden = false;
      button.disabled = false;
    }
  };
}

/* ---------- tableau de bord ---------- */
function tableau() {
  const next = S.days.find(d => d.open && !S.done.includes(d.day));
  const card = S.projects.find(p => p.slug === 'carte-membre');
  const [label, kind] = card ? STATUS[card.status] : ['Pas encore envoyée', ''];
  app.innerHTML = `
  <h1>Bonjour ${esc(S.user.name.split(' ')[0])}</h1>
  <div class="deux">
    <div>
      <div class="reprendre">
        ${next ? `<p class="doux">Jour ${next.day} sur 90, ${esc(next.phase)}</p><h2>${esc(next.title)}</h2><a class="btn" href="#cours/${next.day}">${S.done.length ? 'Continuer la leçon' : 'Commencer la première leçon'}</a>`
          : '<h2>Toutes les leçons ouvertes sont terminées.</h2><p class="doux">Débloque le niveau suivant ou travaille sur tes projets.</p>'}
      </div>
      ${S.levels.map((level, i) => `
        <section class="bloc">
          <h2>Niveau ${i + 1} : ${esc(level.name)}</h2>
          ${level.open ? '' : `<p class="doux petit">Il faut ${level.need} badges pour l’ouvrir. Tu en as ${S.badges}.</p>
            <progress max="${level.need}" value="${S.badges}" aria-label="Badges vers ce niveau"></progress>
            <p style="margin-top:10px"><button class="sec" data-pay="${i}">Débloquer pour ${S.price.toLocaleString('fr')} FCFA</button></p>`}
          <div class="jours">${S.days.filter(d => d.phase === level.name).map(d => d.open
            ? `<a href="#cours/${d.day}" class="${S.done.includes(d.day) ? 'fait' : d.day === next?.day ? 'suite' : ''}" title="${esc(d.title)}">${d.day}</a>`
            : `<span title="${esc(d.title)}">${d.day}</span>`).join('')}</div>
        </section>`).join('')}
    </div>
    <aside>
      <div class="bloc">
        <h3>Ta progression</h3>
        <p><b>${S.badges} badges</b>, ${S.done.length} jours validés sur 90</p>
        <div class="badges">${S.done.map(n => `<span title="Badge du jour ${n}">J${n}</span>`).join('') || '<small>Valide ton premier jour pour gagner un badge.</small>'}</div>
        <progress max="90" value="${S.done.length}" aria-label="Jours validés"></progress>
        <p class="petit doux">Chaque leçon validée et chaque projet validé donnent un badge.</p>
      </div>
      <div class="bloc">
        <h3>Ta carte de développeur</h3>
        <p><span class="etat ${kind}">${label}</span></p>
        <img class="cartes-img" src="modele-carte.png" alt="Modèle de la carte">
        <p style="margin-top:14px"><a class="btn sec" href="#atelier">Ouvrir l’atelier</a></p>
      </div>
    </aside>
  </div>`;
  $$('[data-pay]').forEach(b => { b.onclick = () => payDialog(Number(b.dataset.pay)); });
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

/* ---------- leçon ---------- */
async function cours(n, id) {
  app.innerHTML = '<p class="doux">Chargement de la leçon…</p>';
  let d;
  try { d = await api('days/' + n); } catch (e) {
    app.innerHTML = `<div class="bloc"><h2>Leçon indisponible</h2><p>${esc(e.message)}</p><a class="btn" href="#tableau">Retour au tableau de bord</a></div>`;
    return;
  }
  if (id !== renderId) return;
  const preview = !/Python|SQL/.test(d.phase);
  const list = (title, html) => html ? `<section class="bloc"><h2>${title}</h2>${html}</section>` : '';
  app.innerHTML = `
  <p class="doux">Jour ${d.day} sur 90, ${esc(d.phase)} ${d.done ? '<span class="etat ok">Validé</span>' : ''}</p>
  <h1>${esc(d.title)}</h1>
  <div class="studio">
    <div class="cours">
      <div class="avis"><b>À la fin de cette leçon :</b> ${esc(d.goal)}</div>
      <button type="button" class="sec au-code">Aller à l’éditeur</button>
      ${d.detailed ? d.sections.map(([t, x]) => `<section class="bloc"><h2>${esc(t)}</h2>${md(x)}</section>`).join('')
        : `<section class="bloc"><h2>L’essentiel</h2>${md(d.explain)}<p class="doux petit">Le cours détaillé de ce jour n’est pas encore publié.</p></section>`}
      ${list('Pratique guidée', d.steps && `<p class="petit doux">Fais une étape, regarde le téléphone, puis coche-la.</p><ol class="pas">${d.steps.map(s => `<li>${md(s)}<label><input type="checkbox"> J’ai réussi cette étape</label></li>`).join('')}</ol>`)}
      ${list('Lire les erreurs', d.errors && d.errors.map(([sign, cause, fix]) => `<div class="erreur"><b>${esc(sign)}</b><div>${md(cause)}<p><b>Pour corriger :</b></p>${md(fix)}</div></div>`).join(''))}
      <section class="bloc"><h2>Ton exercice</h2>${md(d.exercise)}${d.checks ? checkList(d.checks) : ''}</section>
      <section class="bloc"><h2>Vérifie que tu as compris</h2>
        <form id="quiz">
          ${d.questions.map(([question, choices], i) => `<fieldset class="question"><legend>${i + 1}. ${esc(question)}</legend>${choices.map((c, j) => `<label><input type="radio" name="q${i}" value="${j}">${esc(c)}</label>`).join('')}</fieldset>`).join('')}
          <p class="avis ko" hidden></p>
          <button>Valider le jour ${d.day}</button>
        </form>
      </section>
      <p class="rangee">${d.day > 1 ? `<a class="btn sec" href="#cours/${d.day - 1}">Jour précédent</a>` : ''}${S.days[d.day]?.open ? `<a class="btn sec" href="#cours/${d.day + 1}">Jour suivant</a>` : ''}</p>
    </div>
    <div class="etabli" id="etabli"></div>
  </div>`;
  // La leçon est rangée en trois onglets.
  const column = $('.cours'), blocks = [...column.querySelectorAll(':scope > section, :scope > details')];
  const tabOf = b => { const t = b.querySelector('h2, summary').textContent; return /Pratique|erreurs/.test(t) ? 1 : /exercice|compris|corrigé/.test(t) ? 2 : 0; };
  const tabs = document.createElement('div');
  tabs.className = 'onglets';
  const open = i => { blocks.forEach(b => { b.hidden = tabOf(b) !== i; }); [...tabs.children].forEach((t, j) => t.classList.toggle('actif', i === j)); };
  ['1. Comprendre', '2. Pratiquer', '3. Valider'].forEach((name, i) => {
    const t = document.createElement('button');
    t.type = 'button'; t.textContent = name; t.onclick = () => open(i);
    tabs.append(t);
  });
  blocks[0]?.before(tabs);
  open(0);
  const controls = $('.cours .controles');
  const editor = studio($('#etabli'), {
    code: d.saved || d.code, draftKey: 'jour' + d.day, preview,
    onChange: code => d.checks && tickList(controls, d.checks, code),
  });
  $('#quiz').onsubmit = async e => {
    e.preventDefault();
    const answers = d.questions.map((_, i) => { const r = $(`[name=q${i}]:checked`); return r ? Number(r.value) : -1; });
    const error = $('#quiz .avis'), button = $('#quiz button');
    button.disabled = true;
    try {
      await api(`days/${d.day}`, { answers, code: editor.value });
      editor.forget();
      S = await api('me');
      toast(`Badge du jour ${d.day} obtenu ! Tu as ${S.badges} badges.`);
      location.hash = S.days[d.day]?.open ? `#cours/${d.day + 1}` : '#tableau';
    } catch (err) {
      error.textContent = err.message;
      error.hidden = false;
      button.disabled = false;
    }
  };
}

/* ---------- atelier carte ---------- */
const cardLink = () => {
  const cert = S.certificates.find(c => c.title === CARD_CERT);
  return location.origin + '/?verifier=' + (cert ? cert.id : 'en-attente');
};
const fillCard = (code, { photo, numero }, link) => code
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

function atelier() {
  const { steps, starter } = S.atelier;
  const sent = S.projects.find(p => p.slug === 'carte-membre');
  const banner = !sent ? '' : {
    soumis: '<div class="avis">Ta carte est en relecture. Tu peux encore la modifier et la renvoyer.</div>',
    valide: '<div class="avis ok">Ta carte est validée. Retrouve-la dans <a href="#certificats">Certificats</a>.</div>',
    a_revoir: `<div class="avis ko"><b>À corriger :</b> ${esc(sent.note || 'Relis les étapes.')}</div>`,
  }[sent.status];
  app.innerHTML = `
  <h1>Atelier : ta carte de développeur</h1>
  <p class="doux">Huit étapes, et tu écris chaque ligne toi-même. Le collage est désactivé dans cet éditeur.</p>
  ${banner}
  <div class="studio">
    <div class="cours">
      <details class="bloc"><summary><b>Voir la carte à obtenir</b></summary><img class="cartes-img" src="modele-carte.png" alt="Modèle : recto avec photo et informations, verso avec QR code"></details>
      ${steps.map((s, i) => `
        <details class="etape" name="etape">
          <summary><i>${i + 1}</i>${esc(s.title)}</summary>
          <div>
            <p>${esc(s.why)}</p>
            <ol>${s.todo.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
            <p class="petit doux">La forme à suivre, à adapter :</p>
            <pre class="ex"><code>${esc(s.sample)}</code></pre>
            <div class="erreur"><b>Piège fréquent</b><div>${esc(s.pitfall)}</div></div>
            ${checkList(s.checks)}
            <p><button type="button" class="sec au-code">Aller à l’éditeur</button></p>
          </div>
        </details>`).join('')}
      <button id="send">Envoyer ma carte pour relecture</button>
    </div>
    <div class="etabli">
      <div class="rangee" style="margin-bottom:10px">
        <label class="btn sec" style="margin:0">${S.user.photo ? 'Changer ma photo' : 'Ajouter ma photo'}<input type="file" id="photo" accept="image/jpeg,image/png" hidden></label>
        <button class="sec" id="print">Imprimer ma carte</button>
        <span id="phone" class="etat"></span>
      </div>
      <div id="editeur" class="grand"></div>
    </div>
  </div>`;
  const blocks = $$('.etape');
  let timer, latest = 0;
  const editor = studio($('#editeur'), {
    code: sent?.code || starter,
    draftKey: 'carte',
    noPaste: true,
    transform: code => fillCard(code, S.user, cardLink()),
    onChange: code => {
      steps.forEach((s, i) => blocks[i].classList.toggle('ok', tickList($('.controles', blocks[i]), s.checks, code)));
      clearTimeout(timer);
      timer = setTimeout(async () => {
        const badge = $('#phone');
        if (!badge) return;
        if (!/class="carte/.test(code)) { badge.textContent = ''; return; }
        const run = ++latest;
        const width = await phoneWidth(fillCard(code, S.user, cardLink()));
        if (run !== latest || width === null) return;
        badge.className = 'etat ' + (width <= 320 ? 'ok' : 'ko');
        badge.textContent = width <= 320 ? 'Téléphone : rien ne dépasse' : `Téléphone : ça dépasse de ${width - 320} px`;
      }, 900);
    },
  });
  (blocks.find(b => !b.classList.contains('ok')) || blocks[0]).open = true;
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
  $('#send').onclick = async () => {
    try {
      await api('projects/carte-membre', { code: editor.value });
      S = await api('me');
      toast('Carte envoyée. Tu seras fixé après la relecture.');
      atelier();
    } catch (err) { fail(err); }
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
  app.innerHTML = `
  <h1>Projets</h1>
  <p class="rangee">${others.map(([k, t]) => `<button class="${k === slug ? '' : 'sec'}" data-slug="${k}">${esc(t)}</button>`).join('')}<a class="btn sec" href="#atelier">Ma carte de développeur</a></p>
  <p><span class="etat ${kind}">${label}</span></p>
  ${sent?.note ? `<div class="avis ko"><b>À corriger :</b> ${esc(sent.note)}</div>` : ''}
  <div id="editeur"></div>
  <p><button id="send">Envoyer pour relecture</button></p>`;
  const editor = studio($('#editeur'), {
    code: sent?.code || '<!doctype html>\n<html lang="fr">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Mon projet</title>\n</head>\n<body>\n  <h1>Mon projet</h1>\n</body>\n</html>',
    draftKey: 'projet-' + slug,
  });
  $$('[data-slug]').forEach(b => { b.onclick = () => projets(b.dataset.slug); });
  $('#send').onclick = async () => {
    try {
      await api('projects/' + slug, { code: editor.value });
      S = await api('me');
      toast('Projet envoyé pour relecture.');
      projets(slug);
    } catch (err) { fail(err); }
  };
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
    frame.srcdoc = withSpy(fillCard(card.code, S.user, cardLink()));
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
    $('iframe', block).srcdoc = fillCard(p.code, p, location.origin + '/?verifier=en-attente');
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
      html = `<article class="diplome"><p><span class="etat ok">Authentique</span></p><h1>${esc(c.name)}</h1><p class="doux">Membre ${esc(c.numero)}</p><h3>${esc(c.title)}</h3><p>Délivré par Code Master Academy le ${new Date(c.issued_at).toLocaleDateString('fr')}</p><p class="petit doux">Ce document n’est pas une pièce d’identité de l’État.</p></article>`;
    } catch (e) {
      html = `<div class="bloc"><span class="etat ko">Introuvable</span><h1 style="margin-top:12px">Vérification impossible</h1><p>${esc(e.message)}</p></div>`;
    }
  }
  app.innerHTML = `<div style="max-width:560px;margin:auto">${html}<p style="margin-top:18px"><a href="/">Aller à Code Master Academy</a></p></div>`;
}

/* ---------- navigation ---------- */
const TABS = { tableau: 'Tableau de bord', cours: 'Leçon', atelier: 'Atelier carte', projets: 'Projets', erreurs: 'Erreurs', certificats: 'Certificats' };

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
    <label><input type="checkbox" name="contact_ok" ${me.contact_ok ? 'checked' : ''}> J’accepte d’être contacté par e-mail pour une collaboration</label>
    <button>Enregistrer</button></form>` : `<div class="bloc"><p>Encore ${90 - S.done.length} jours pour entrer dans ce classement.</p></div>`}
  ${talents ? `<section class="bloc"><h2>À contacter (admin)</h2>${talents.map(t => `<p><b>${esc(t.name)}</b> · <a href="mailto:${esc(t.email)}?subject=Collaboration">${esc(t.email)}</a> ${lienSur(t.lien)}</p>`).join('') || '<p>Aucun diplômé disponible.</p>'}</section>` : ''}`;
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
  if (query.get('reinit') || query.get('confirmer')) return lienEmail(query);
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
    }
  } catch (e) {
    if (e.status === 401) { token = null; store.del('t'); return accueil('login'); }
    app.innerHTML = `<div class="bloc"><h2>Impossible de charger ton espace</h2><p>${esc(e.message)}</p><button onclick="render()">Réessayer</button></div>`;
    return;
  }
  if (id !== renderId) return;
  const [view = 'tableau', arg] = location.hash.slice(1).split('/');
  const nextDay = S.days.find(d => d.open && !S.done.includes(d.day))?.day || 1;
  const tabs = { ...TABS, github: 'Atelier GitHub', meilleurs: 'Meilleurs', ...(S.user.is_admin && { relecture: 'Relecture' }) };
  menu.innerHTML = Object.entries(tabs).map(([k, t]) => `<a href="#${k === 'cours' ? 'cours/' + nextDay : k}" ${k === (view || 'tableau') ? 'aria-current="page"' : ''}>${t}</a>`).join('') + '<button id="logout">Se déconnecter</button>';
  $('#logout').onclick = () => { store.del('t'); token = null; S = null; history.replaceState(null, '', location.pathname); accueil('login'); };
  const views = { tableau, atelier, projets, erreurs, certificats, meilleurs, github: atelierGitHub, cours: () => cours(Number(arg) || nextDay, id), relecture };
  scrollTo(0, 0);
  try { await (views[view] || tableau)(); } catch (e) { fail(e); }
}
addEventListener('click', e => e.target.closest('.au-code') && $('.etabli')?.scrollIntoView());
addEventListener('hashchange', render);
render();
