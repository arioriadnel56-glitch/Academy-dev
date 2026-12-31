// Les anatomies des cours : l'exemple d'une leçon démonté pièce par pièce (réservé aux abonnés premium).
// Trois façons de regarder : « démontée » (on fait défiler), « vue éclatée » (les pièces s'écartent)
// et « teste-toi » (on retrouve la pièce à partir de son rôle).

const niveauDuJour = jour => S.levels.findIndex(l => l.name === S.days.find(d => d.day === jour)?.phase) + 1;
const aPremium = jour => (S.premium || []).includes(niveauDuJour(jour));
const prixDe = offre => offre?.prix ? ` · ${offre.prix}` : '';
let anFermer = () => {}; // détache les écouteurs de l'anatomie affichée

/* ---------- la liste ---------- */
async function pageAnatomies(id) {
  anFermer();
  app.innerHTML = '<p class="doux">Chargement des anatomies…</p>';
  const { niveaux } = await api('anatomies');
  if (id !== renderId) return;
  const courant = niveauDuJour(S.suite?.day || 90);
  app.innerHTML = `
  <header class="tete"><div><h1>Anatomies des cours</h1>
    <p class="doux">L’exemple de chaque leçon démonté pièce par pièce : à quoi sert chaque morceau, et le piège à éviter.</p></div></header>
  ${niveaux.map(n => `
    <details class="bloc an-niveau" ${n.niveau === courant ? 'open' : ''}>
      <summary><h2>Niveau ${n.niveau} : ${esc(n.nom)}</h2><span class="etat ${n.ouvert ? 'ok' : ''}">${n.ouvert ? 'Ouvert' : '🔒 Premium'}</span></summary>
      ${n.ouvert ? '' : `<div class="an-offre"><p>Abonne-toi pour démonter les ${n.jours.length} leçons de ce niveau.</p>
        ${n.lien ? `<button type="button" data-abo="${n.niveau}">S’abonner au niveau ${n.niveau}${esc(prixDe(n))}</button>` : '<span class="doux petit">Abonnement bientôt disponible.</span>'}</div>`}
      <div class="an-grille">${n.jours.map(d => `
        <a href="#anatomies/${d.day}" class="an-jour ${n.ouvert ? '' : 'ferme-premium'}">
          <small>Jour ${d.day}${n.ouvert ? '' : ' · 🔒'}</small><b>${esc(d.lecon)}</b><span>${esc(d.titre)} · ${d.pieces} pièces</span>
        </a>`).join('')}</div>
    </details>`).join('')}`;
  $$('[data-abo]').forEach(b => { b.onclick = () => abonnement(niveaux[Number(b.dataset.abo) - 1]); });
}

/* ---------- colorer et découper le code ---------- */
const AN_MOTS = {
  python: /(#[^\n]*)|([rbf]?"""[\s\S]*?"""|[rbf]?"(?:\\.|[^"\\\n])*"|[rbf]?'(?:\\.|[^'\\\n])*')|\b(and|as|break|class|continue|def|del|elif|else|except|False|finally|for|from|global|if|import|in|is|lambda|None|not|or|pass|raise|return|True|try|while|with|yield)\b|\b(\d+(?:\.\d+)?)\b/g,
  sql: /(--[^\n]*)|('(?:[^'\n]|'')*')|\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|JOIN|LEFT|ON|GROUP|BY|ORDER|HAVING|LIMIT|AS|AND|OR|NOT|NULL|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|INDEX|BEGIN|COMMIT|ROLLBACK|DESC|ASC|DISTINCT|IS|IN|LIKE|COUNT|SUM|AVG|MIN|MAX|INTEGER|TEXT|REAL|DEFAULT|CHECK)\b|\b(\d+(?:\.\d+)?)\b/gi,
};

// Chaque morceau connaît sa couleur, les pièces qui le contiennent (dans) et la plus petite d'entre elles (propre).
function anMorceaux(code, lang, parties) {
  const re = AN_MOTS[lang], sortes = re ? ['com', 'str', 'mot', 'num'] : KINDS;
  const couleur = new Array(code.length).fill('');
  if (lang !== 'texte') {
    for (const m of code.matchAll(re || TOKENS)) {
      couleur.fill(sortes[m.slice(1).findIndex(x => x !== undefined)], m.index, m.index + m[0].length);
    }
  }
  const bornes = new Set([0, code.length]);
  parties.forEach(p => bornes.add(p.debut).add(p.fin));
  for (let i = 1; i < code.length; i++) if (couleur[i] !== couleur[i - 1]) bornes.add(i);
  const b = [...bornes].sort((x, y) => x - y);
  const taille = k => parties[k].fin - parties[k].debut;
  return b.slice(0, -1).map((debut, i) => {
    const dans = parties.map((p, k) => p.debut <= debut && debut < p.fin ? k : -1).filter(k => k >= 0);
    const propre = dans.reduce((m, k) => m < 0 || taille(k) < taille(m) ? k : m, -1);
    return { debut, texte: code.slice(debut, b[i + 1]), couleur: couleur[debut], dans, propre };
  });
}

const anSpan = (m, plus = '') => `<span class="${m.couleur ? 't-' + m.couleur : ''} ${plus}" data-p="${m.dans.join(' ')}" data-o="${m.propre}">${esc(m.texte)}</span>`;

// Le code de la planche, avec un repère numéroté au début de chaque pièce.
const anCode = (morceaux, parties) => morceaux.map(m => {
  const ici = parties.map((p, k) => p.debut === m.debut ? k : -1).filter(k => k >= 0);
  return (ici.length ? `<i class="an-rep" data-rep="${ici.join(' ')}" aria-hidden="true"><b></b></i>` : '') + anSpan(m);
}).join('');

/* ---------- une anatomie ---------- */
function anVerrou(a) {
  app.innerHTML = `<a class="an-retour" href="#anatomies">← Toutes les anatomies</a>
  <div class="bloc an-verrou">
    <div class="bouclier" aria-hidden="true">🔒</div>
    <p class="an-sur">Jour ${a.day} · Niveau ${a.niveau}</p>
    <h1>${esc(a.titre)}</h1>
    <p>Cette anatomie démonte l’exemple du cours en <b>${a.pieces} pièces</b> : le rôle de chacune et le piège à éviter.</p>
    <p class="doux">Les anatomies sont réservées aux membres premium du niveau ${a.niveau} (${esc(a.nomNiveau)}). La leçon, la pratique et la vérification restent ouvertes comme avant.</p>
    <p class="rangee an-centre">${a.offre?.lien ? `<button type="button" data-abo>S’abonner au niveau ${a.niveau}${esc(prixDe(a.offre))}</button>` : '<span class="avis">L’abonnement de ce niveau n’est pas encore en vente. Reviens bientôt.</span>'}
      <a class="btn sec" href="#cours/${a.day}">Retour à la leçon</a></p>
  </div>`;
  const b = $('[data-abo]');
  if (b) b.onclick = () => abonnement(a.offre);
}

async function pageAnatomie(n, id) {
  anFermer();
  app.innerHTML = '<p class="doux">Chargement de l’anatomie…</p>';
  let a;
  try { a = await api('anatomies/' + n); } catch (e) {
    app.innerHTML = `<div class="bloc"><h2>Anatomie indisponible</h2><p>${esc(e.message)}</p><a class="btn" href="#anatomies">Toutes les anatomies</a></div>`;
    return;
  }
  if (id !== renderId) return;
  if (a.verrou) return anVerrou(a);

  const P = a.parties, morceaux = anMorceaux(a.code, a.lang, P);
  const suivant = a.day < 90 ? a.day + 1 : null;
  app.innerHTML = `
  <a class="an-retour" href="#anatomies">← Toutes les anatomies</a>
  <header class="tete">
    <div><p class="an-sur">Anatomie · Jour ${a.day} · Niveau ${a.niveau}</p><h1>${esc(a.titre)}</h1><p class="doux">${esc(a.lecon)}</p></div>
    <a class="btn sec" href="#cours/${a.day}">Voir la leçon</a>
  </header>
  <div class="an">
    <div class="an-texte">
      <section class="an-partie an-intro actif" data-k="-1">
        ${md(a.intro)}
        <p class="petit doux">Fais défiler pour démonter, ou touche une pièce dans le code.</p>
      </section>
      ${P.map((p, k) => `
      <section class="an-partie" data-k="${k}" tabindex="0">
        <span class="an-num">${String(k + 1).padStart(2, '0')}</span>
        <h3>${esc(p.nom)}</h3>
        ${md(p.role)}
        ${p.piege ? `<div class="an-piege"><b>Piège</b>${md(p.piege)}</div>` : ''}
      </section>`).join('')}
      <section class="an-bilan bloc">
        <h3>À retenir</h3>
        <p class="an-retenir">${esc(a.retenir)}</p>
        <p class="rangee"><button type="button" data-tester>Teste-toi sur ces ${P.length} pièces</button>${suivant ? `<a class="btn sec" href="#anatomies/${suivant}">Anatomie du jour ${suivant} →</a>` : ''}</p>
      </section>
    </div>
    <div class="an-quiz bloc" hidden aria-live="polite"></div>
    <figure class="an-planche">
      <div class="an-modes" role="group" aria-label="Façon de regarder">
        <button type="button" data-mode="demontee" aria-pressed="true">Démontée</button>
        <button type="button" data-mode="eclatee" aria-pressed="false">Vue éclatée</button>
        <button type="button" data-mode="test" aria-pressed="false">Teste-toi</button>
      </div>
      <div class="an-scene">
        <div class="an-vue"><pre class="an-code">${anCode(morceaux, P)}</pre></div>
        <div class="an-eclate" hidden tabindex="0" aria-label="Vue éclatée : glisse, ou utilise les flèches, pour la faire tourner"><div class="an-pile"></div></div>
      </div>
      <label class="an-ecart" hidden>Écartement<input type="range" min="0" max="100" value="45"></label>
      <figcaption>
        <button type="button" class="sec" data-pas="-1" aria-label="Pièce précédente">←</button>
        <span class="an-fig" aria-live="polite"></span>
        <button type="button" class="sec" data-pas="1" aria-label="Pièce suivante">→</button>
      </figcaption>
    </figure>
  </div>`;

  const texte = $('.an-texte'), sections = $$('.an-partie'), planche = $('.an-planche'), vue = $('.an-vue'), pre = $('.an-vue pre');
  const eclate = $('.an-eclate'), pile = $('.an-pile'), reglage = $('.an-ecart'), quiz = $('.an-quiz'), legende = $('.an-fig');
  const spans = $$('span', pre), reperes = $$('.an-rep', pre);
  const etroit = () => matchMedia('(max-width: 900px)').matches;
  const doux = () => calme() ? 'auto' : 'smooth';
  let actif = -1, mode = 'demontee', gel = 0, attente = 0;

  const listeDe = s => s ? s.split(' ').map(Number) : [];
  function eclairer(k) {
    spans.forEach(s => {
      const dedans = k >= 0 && listeDe(s.dataset.p).includes(k);
      s.classList.toggle('net', dedans);
      s.classList.toggle('voile', k >= 0 && !dedans);
    });
    reperes.forEach(r => {
      const ici = listeDe(r.dataset.rep).includes(k);
      r.classList.toggle('on', ici);
      r.firstChild.textContent = ici ? k + 1 : '';
    });
  }
  // Amène la pièce dans la fenêtre de la planche quand le code déborde.
  function cadrer(k) {
    const s = k >= 0 && spans.find(x => listeDe(x.dataset.p).includes(k));
    if (!s) return vue.scrollTo({ top: 0, left: 0, behavior: doux() });
    const r = s.getBoundingClientRect(), v = vue.getBoundingClientRect();
    const dx = r.left < v.left + 16 || r.left > v.right - 60 ? r.left - v.left - 24 : 0;
    const dy = r.top < v.top + 16 || r.bottom > v.bottom - 16 ? r.top - v.top - v.height / 2 : 0;
    if (dx || dy) vue.scrollBy({ left: dx, top: dy, behavior: doux() });
  }
  function montrer(k) {
    actif = k;
    sections.forEach(s => s.classList.toggle('actif', Number(s.dataset.k) === k));
    eclairer(k);
    cadrer(k);
    $$('.an-couche', pile).forEach(c => c.classList.toggle('actif', k >= 0 && Number(c.dataset.k) === k));
    pile.classList.toggle('choisie', k >= 0);
    legende.innerHTML = `<b>FIG_${String(k + 2).padStart(3, '0')}</b> ${esc(k < 0 ? 'L’exemple entier' : P[k].nom)}`;
    $('[data-pas="-1"]').disabled = k < 0;
    $('[data-pas="1"]').disabled = k >= P.length - 1;
  }
  // La hauteur d'écran à laquelle une explication devient « celle qu'on lit ».
  const ancre = () => etroit() ? Math.min(planche.getBoundingClientRect().bottom + 80, innerHeight - 40) : innerHeight * 0.45;
  function aller(k) {
    const s = sections.find(x => Number(x.dataset.k) === k);
    if (!s) return;
    gel = Date.now() + 900;
    montrer(k);
    const haut = etroit() ? planche.offsetHeight + 16 : ancre() - 60;
    scrollTo({ top: scrollY + s.getBoundingClientRect().top - haut, behavior: doux() });
  }
  function suivre() {
    attente = 0;
    if (mode === 'test' || Date.now() < gel) return;
    const limite = ancre();
    let k = -1;
    for (const s of sections) if (s.getBoundingClientRect().top < limite) k = Number(s.dataset.k);
    if (k !== actif) montrer(k);
  }
  const defile = () => { if (!attente) attente = requestAnimationFrame(suivre); };

  /* ----- vue éclatée : une couche par pièce, les pièces contenues passent devant celles qui les contiennent ----- */
  const profondeur = k => P.filter((p, j) => j !== k && p.debut <= P[k].debut && p.fin >= P[k].fin).length;
  const ordre = P.map((_, k) => k).sort((x, y) => profondeur(x) - profondeur(y) || x - y);
  const cadre = morceaux.some(m => m.propre < 0 && m.texte.trim());
  // Des plaques posées à plat et empilées : x les incline, z les fait tourner.
  const angle = { x: 52, z: -18 };
  function construirePile() {
    if (pile.firstChild) return;
    pile.innerHTML = [...(cadre ? [-1] : []), ...ordre].map(k => `
      <div class="an-couche" data-k="${k}">
        <pre class="an-code">${morceaux.map(m => anSpan(m, m.propre === k ? 'plein' : 'cache')).join('')}</pre>
        <small>${k < 0 ? 'Le reste' : `${k + 1} · ${esc(P[k].nom)}`}</small>
      </div>`).join('');
  }
  function tourner() {
    if (eclate.hidden) return;
    const couches = $$('.an-couche', pile), pas = Number($('input', reglage).value) * 1.5;
    couches.forEach((c, i) => { c.style.transform = `translateZ(${(i - (couches.length - 1) / 2) * pas}px)`; });
    const fond = pas * (couches.length - 1), x = angle.x * Math.PI / 180, z = angle.z * Math.PI / 180;
    const l = pile.offsetWidth, h = pile.offsetHeight;
    const large = l * Math.cos(z) + h * Math.abs(Math.sin(z));
    const haut = (l * Math.abs(Math.sin(z)) + h * Math.cos(z)) * Math.cos(x) + fond * Math.sin(x);
    const echelle = Math.min(1.1, (eclate.clientWidth - 20) / large, (eclate.clientHeight - 20) / haut) * 0.9;
    pile.style.transform = `translate(-50%,-50%) scale(${echelle}) rotateX(${angle.x}deg) rotateZ(${angle.z}deg)`;
  }
  const borne = (v, m) => Math.max(-m, Math.min(m, v));
  const incliner = v => Math.max(0, Math.min(68, v));
  let tire = null, aTire = false;
  eclate.onpointerdown = e => { tire = { x: e.clientX, y: e.clientY, ax: angle.x, az: angle.z }; aTire = false; };
  eclate.onpointermove = e => {
    if (!tire) return;
    const dx = e.clientX - tire.x, dy = e.clientY - tire.y;
    if (!aTire && Math.hypot(dx, dy) < 5) return;
    if (!aTire) { aTire = true; eclate.setPointerCapture(e.pointerId); eclate.classList.add('tenue'); }
    angle.z = borne(tire.az - dx / 3, 55);
    angle.x = incliner(tire.ax - dy / 3);
    tourner();
  };
  eclate.onpointerup = eclate.onpointercancel = () => { tire = null; eclate.classList.remove('tenue'); };
  eclate.onkeydown = e => {
    const d = { ArrowLeft: [0, -8], ArrowRight: [0, 8], ArrowUp: [8, 0], ArrowDown: [-8, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    angle.x = incliner(angle.x + d[0]); angle.z = borne(angle.z + d[1], 55);
    tourner();
  };
  eclate.onclick = e => {
    const c = !aTire && e.target.closest('.an-couche');
    if (c && c.dataset.k !== '-1') aller(Number(c.dataset.k));
  };
  $('input', reglage).oninput = tourner;

  /* ----- teste-toi ----- */
  let file = [], rang = 0, bons = 0, erreursIci = 0, repondu = false;
  function question() {
    repondu = false; erreursIci = 0;
    eclairer(-1);
    if (rang >= file.length) {
      quiz.innerHTML = `<h3>${bons === P.length ? 'Sans faute !' : 'Terminé'}</h3>
        <p>${bons} pièce${bons > 1 ? 's' : ''} sur ${P.length} trouvée${bons > 1 ? 's' : ''} du premier coup.</p>
        <p class="rangee"><button type="button" data-encore>Recommencer</button><button type="button" class="sec" data-fin>Revenir à l’anatomie</button></p>`;
      $('[data-encore]', quiz).onclick = lancer;
      $('[data-fin]', quiz).onclick = () => passer('demontee');
      return;
    }
    const p = P[file[rang]];
    quiz.innerHTML = `<p class="doux petit">Pièce ${rang + 1} sur ${P.length}</p>
      <h3>Touche dans le code la pièce qui correspond :</h3>
      <div class="an-enonce">${md(p.role)}</div>
      <p class="an-retour-quiz" role="status"></p>
      <p class="rangee"><button type="button" class="sec" data-voir>Montrer la réponse</button></p>`;
    $('[data-voir]', quiz).onclick = () => reveler(false);
    vue.scrollTo(0, 0);
  }
  function reveler(trouve) {
    repondu = true;
    const k = file[rang];
    if (trouve && !erreursIci) bons++;
    eclairer(k); cadrer(k);
    const retour = $('.an-retour-quiz', quiz);
    retour.className = 'an-retour-quiz ' + (trouve ? 'ok' : '');
    retour.textContent = (trouve ? 'Oui : ' : 'C’était : ') + P[k].nom;
    $('.rangee', quiz).innerHTML = '<button type="button" data-suite>Pièce suivante →</button>';
    $('[data-suite]', quiz).onclick = () => { rang++; question(); };
  }
  function repondre(k) {
    if (repondu || rang >= file.length) return;
    if (k === file[rang]) return reveler(true);
    erreursIci++;
    const retour = $('.an-retour-quiz', quiz);
    retour.className = 'an-retour-quiz ko';
    retour.textContent = k < 0 ? 'Là, ce n’est pas une des pièces. Vise le cœur du morceau.' : `Ça, c’est « ${P[k].nom} ». Cherche encore.`;
  }
  function lancer() {
    file = P.map((_, k) => k);
    for (let i = file.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [file[i], file[j]] = [file[j], file[i]]; }
    rang = 0; bons = 0;
    question();
  }
  // Au clavier : chaque pièce est atteignable pendant le test.
  const premiers = P.map((_, k) => spans.find(s => Number(s.dataset.o) === k)).filter(Boolean);
  pre.onkeydown = e => {
    if (mode !== 'test' || (e.key !== 'Enter' && e.key !== ' ')) return;
    const s = e.target.closest('span[data-o]');
    if (s) { e.preventDefault(); repondre(Number(s.dataset.o)); }
  };
  pre.onclick = e => {
    const s = e.target.closest('span[data-o]');
    if (!s) return;
    const k = Number(s.dataset.o);
    if (mode === 'test') repondre(k);
    else if (k >= 0) aller(k);
  };

  function passer(nouveau) {
    mode = nouveau;
    $$('[data-mode]', planche).forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    const test = mode === 'test', trois = mode === 'eclatee';
    texte.hidden = test;
    quiz.hidden = !test;
    vue.hidden = trois;
    eclate.hidden = reglage.hidden = !trois;
    $('figcaption', planche).hidden = test;
    pre.classList.toggle('devine', test);
    premiers.forEach(s => { if (test) { s.tabIndex = 0; s.setAttribute('role', 'button'); } else { s.removeAttribute('tabindex'); s.removeAttribute('role'); } });
    if (test) { lancer(); scrollTo({ top: scrollY + $('.an').getBoundingClientRect().top - 12, behavior: doux() }); return; }
    if (trois) { construirePile(); tourner(); }
    montrer(actif);
    gel = Date.now() + 400;
  }
  $$('[data-mode]', planche).forEach(b => { b.onclick = () => passer(b.dataset.mode); });
  $$('[data-pas]', planche).forEach(b => { b.onclick = () => aller(actif + Number(b.dataset.pas)); });
  $('[data-tester]').onclick = () => passer('test');
  sections.forEach(s => {
    s.onclick = () => aller(Number(s.dataset.k));
    s.onkeydown = e => { if (e.key === 'Enter') aller(Number(s.dataset.k)); };
  });

  const retaille = () => { tourner(); defile(); };
  addEventListener('scroll', defile, { passive: true });
  addEventListener('resize', retaille);
  anFermer = () => { removeEventListener('scroll', defile); removeEventListener('resize', retaille); cancelAnimationFrame(attente); anFermer = () => {}; };
  addEventListener('hashchange', () => anFermer(), { once: true });
  scrollTo(0, 0);
  montrer(-1);
}
