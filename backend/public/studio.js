// L'espace de pratique : décompte, éditeur sans collage, exécution et aperçu.

/* ---------- décompte : démarre au clic dans l'éditeur ---------- */
function decompte(barre, zone) {
  barre.innerHTML = `<b class="temps">00:00:00</b><span class="quoi" role="status">Chargement…</span>
    <span class="rangee"><button type="button" class="sec" data-pause hidden>Pause</button><button type="button" class="sec danger" data-annuler hidden>Annuler</button></span>`;
  const temps = $('.temps', barre), quoi = $('.quoi', barre), pause = $('[data-pause]', barre), annuler = $('[data-annuler]', barre);
  let etat, fin, occupe = false;
  const dessiner = () => {
    if (!etat) return;
    const reste = etat.pause ? etat.reste : Math.max(0, Math.round((fin - Date.now()) / 1000));
    const fini = !etat.arret && reste === 0;
    const nom = fini ? 'fini' : etat.arret ? 'arret' : etat.pause ? 'pause' : 'marche';
    temps.textContent = new Date((etat.arret ? 0 : reste) * 1000).toISOString().slice(11, 19);
    if (barre.dataset.etat === nom) return;
    barre.dataset.etat = nom;
    quoi.textContent = { fini: 'Temps écoulé. À demain !', arret: 'Clique dans l’éditeur pour lancer le décompte', pause: 'En pause', marche: 'Décompte en cours' }[nom];
    pause.hidden = annuler.hidden = etat.arret || fini;
    pause.textContent = etat.pause ? 'Reprendre' : 'Pause';
    zone.readOnly = fini;
  };
  const maj = async action => {
    if (occupe) return;
    occupe = true;
    try {
      etat = await api('chrono', action && { action });
      fin = Date.now() + etat.reste * 1000;
      delete barre.dataset.etat;
      dessiner();
    } catch (e) { fail(e); } finally { occupe = false; }
  };
  const lancer = () => { if (etat && (etat.arret || etat.pause) && etat.reste > 0) maj('demarrer'); };
  zone.addEventListener('focus', lancer);
  zone.addEventListener('pointerdown', lancer);
  zone.addEventListener('keydown', lancer);
  pause.onclick = () => maj(etat.pause ? 'demarrer' : 'pause');
  annuler.onclick = () => {
    if (!confirm('Annuler le décompte ? Il revient à zéro. Ton code est conservé.')) return;
    zone.blur();
    maj('annuler');
  };
  maj().then(() => { if (document.activeElement === zone) lancer(); });
  const minuteur = setInterval(() => (barre.isConnected ? dessiner() : clearInterval(minuteur)), 500);
}

/* ---------- collage interdit ---------- */
function sansCollage(zone, apresSaisie) {
  let avant = zone.value;
  const refus = () => toast('Le collage est désactivé : écris le code toi-même.', true);
  const bloquer = e => { e.preventDefault(); refus(); };
  zone.addEventListener('paste', bloquer);
  zone.addEventListener('drop', bloquer);
  zone.addEventListener('beforeinput', e => {
    if (/^insertFrom|^insertReplacementText/.test(e.inputType) || (e.data && e.data.length > 40)) bloquer(e);
  });
  // Dernier filet (certains claviers de téléphone collent sans le dire).
  zone.addEventListener('input', e => {
    if (!/^history/.test(e.inputType || '') && zone.value.length - avant.length > 60) { zone.value = avant; refus(); }
    avant = zone.value;
    apresSaisie();
  });
}

/* ---------- exécution Python et SQL dans le navigateur ---------- */
const DONNEES_SQL = "CREATE TABLE clients(id INTEGER,nom TEXT,ville TEXT);INSERT INTO clients VALUES(1,'Koffi','Cotonou'),(2,'Afi','Cotonou'),(3,'Awa','Porto-Novo');CREATE TABLE commandes(id INTEGER,client_id INTEGER,montant INTEGER);INSERT INTO commandes VALUES(1,1,3000),(2,2,8000),(3,2,4000),(4,3,7000);";
let ouvrier, moteurs = {};
function executerHorsPage(lang, code, donnees) {
  return new Promise(fin => {
    ouvrier ||= new Worker('worker.js');
    const arreter = () => { ouvrier?.terminate(); ouvrier = null; moteurs = {}; };
    const minuteur = setTimeout(() => {
      const pret = moteurs[lang];
      arreter();
      fin({ out: '', err: pret ? 'Arrêté : trop long. Cherche une boucle sans fin.' : 'Le moteur d’exécution n’a pas pu se charger.', indisponible: !pret });
    }, moteurs[lang] ? 8000 : 45000);
    ouvrier.onmessage = m => {
      clearTimeout(minuteur);
      const indisponible = /importScripts|NetworkError|Failed to (fetch|load)/i.test(m.data.err || '');
      if (!indisponible) moteurs[lang] = true;
      fin({ ...m.data, indisponible });
    };
    ouvrier.onerror = () => { clearTimeout(minuteur); arreter(); fin({ out: '', err: 'Impossible de lancer l’exécution.', indisponible: true }); };
    ouvrier.postMessage({ lang, code, setup: donnees ? DONNEES_SQL : 'SELECT 1;' });
  });
}
const erreurCourte = r => r.err.trim().split('\n').slice(-3).join('\n');

/* ---------- éditeur ---------- */
const FICHIERS = { html: 'index.html', python: 'main.py', sql: 'requetes.sql', texte: 'document.md' };
function studio(root, { code, draftKey, transform = c => c, lang = 'html', donnees = false, onChange = () => {} }) {
  const key = draftKey && `draft:${S.user.id}:${draftKey}`;
  const web = lang === 'html', lancable = lang === 'python' || lang === 'sql';
  root.innerHTML = `
    <div class="chrono"></div>
    <div class="onglet"><i></i><i></i><i></i><span>${FICHIERS[lang]}</span><em>Collage désactivé</em></div>
    <div class="editeur"><pre aria-hidden="true"></pre><div class="zone"><pre class="hl" aria-hidden="true"></pre><textarea wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Ton code"></textarea></div></div>
    <div class="barre">
      <span class="petit doux">${web || lancable ? 'Ctrl + Entrée pour exécuter' : 'Écris ta réponse dans ce document.'}</span>
      <span class="rangee">${web ? '<button type="button" class="sec" data-tel>Voir en grand</button>' : ''}${web || lancable ? '<button type="button" data-run>Exécuter</button>' : ''}</span>
    </div>
    <ul class="journal" aria-live="polite"></ul>
    ${web ? '<div class="telephone"><iframe class="apercu" sandbox="allow-scripts allow-modals" title="Aperçu de ton code"></iframe></div>' : ''}`;
  const area = $('textarea', root), gutter = $('.editeur > pre', root), frame = $('iframe', root), journal = $('.journal', root), hl = $('.hl', root);
  area.value = (key && store.get(key)) || code;

  const log = (text, kind = '', help = '') => {
    if (journal.children.length > 40) return;
    const li = document.createElement('li');
    li.className = kind;
    li.textContent = text;
    if (help) li.insertAdjacentHTML('beforeend', `<small>${esc(help)}</small>`);
    journal.append(li);
  };
  const scroll = () => { gutter.scrollTop = hl.scrollTop = area.scrollTop; hl.scrollLeft = area.scrollLeft; };
  const numbers = () => {
    gutter.textContent = area.value.split('\n').map((_, i) => i + 1).join('\n');
    hl.innerHTML = colorize(area.value);
    scroll();
  };
  async function run() {
    journal.innerHTML = '';
    if (lancable) {
      log('Exécution… le premier lancement peut prendre un moment.');
      const r = await executerHorsPage(lang, area.value, donnees);
      if (!journal.isConnected) return;
      journal.innerHTML = '';
      if (r.out) log(r.out);
      if (r.err) log(erreurCourte(r), 'err'); else if (!r.out) log('(aucun résultat affiché)');
      return;
    }
    if (!web) return;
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
    if (web && !/\b(for|while)\s*\(|\bdo\s*\{|\b(alert|prompt|confirm)\s*\(/.test(area.value)) timer = setTimeout(run, 600);
  }
  sansCollage(area, changed);
  area.addEventListener('scroll', scroll);
  let escaped = false;
  area.addEventListener('keydown', e => {
    if (e.key === 'Escape') { escaped = true; return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
    if (area.readOnly) return;
    if (e.key === 'Tab' && !e.shiftKey && !escaped) { e.preventDefault(); document.execCommand('insertText', false, lang === 'python' ? '    ' : '  '); }
    if (e.key === 'Enter' && !e.ctrlKey) {
      e.preventDefault();
      const before = area.value.slice(0, area.selectionStart).split('\n').pop();
      const plus = lang === 'python' && before.trimEnd().endsWith(':') ? '    ' : '';
      document.execCommand('insertText', false, '\n' + before.match(/^\s*/)[0] + plus);
    }
    escaped = false;
  });
  decompte($('.chrono', root), area);
  $('[data-run]', root)?.addEventListener('click', run);
  $('[data-tel]', root)?.addEventListener('click', e => {
    const large = frame.parentElement.classList.toggle('large');
    e.target.textContent = large ? 'Voir en téléphone' : 'Voir en grand';
    run();
  });
  numbers();
  onChange(area.value);
  if (web) run();
  return {
    get value() { return area.value; },
    run, frame, log,
    forget: () => key && store.del(key),
    allerLigne(n) {
      const lignes = area.value.split('\n'), debut = lignes.slice(0, n - 1).join('\n').length + (n > 1 ? 1 : 0);
      area.focus();
      area.setSelectionRange(debut, debut + (lignes[n - 1]?.length || 0));
      area.scrollTop = Math.max(0, (n - 4) * 22);
      area.scrollIntoView({ block: 'center' });
      scroll();
    },
  };
}
