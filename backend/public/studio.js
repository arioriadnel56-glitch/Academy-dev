// L'espace de pratique, façon VS Code : décompte, explorateur, éditeur sans collage, terminal et aperçu.

/* ---------- décompte : démarre au clic dans l'éditeur ou le terminal ---------- */
function decompte(barre, zones, surFin) {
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
    quoi.textContent = { fini: 'Temps écoulé. À demain !', arret: 'Clique dans l’éditeur ou le terminal pour lancer le décompte', pause: 'En pause', marche: 'Décompte en cours' }[nom];
    pause.hidden = annuler.hidden = etat.arret || fini;
    pause.textContent = etat.pause ? 'Reprendre' : 'Pause';
    surFin(fini);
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
  for (const zone of zones) for (const type of ['focus', 'pointerdown', 'keydown']) zone.addEventListener(type, lancer);
  pause.onclick = () => maj(etat.pause ? 'demarrer' : 'pause');
  annuler.onclick = () => {
    if (!confirm('Annuler le décompte ? Il revient à zéro. Ton code est conservé.')) return;
    document.activeElement?.blur();
    maj('annuler');
  };
  maj().then(() => { if (zones.includes(document.activeElement)) lancer(); });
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
  // À appeler quand le programme change lui-même le texte (autre fichier, historique du terminal).
  return { ancrer: () => { avant = zone.value; } };
}

/* ---------- exécution JavaScript, Python et SQL, hors de la page ---------- */
const DONNEES_SQL = "CREATE TABLE clients(id INTEGER,nom TEXT,ville TEXT);INSERT INTO clients VALUES(1,'Koffi','Cotonou'),(2,'Afi','Cotonou'),(3,'Awa','Porto-Novo');CREATE TABLE commandes(id INTEGER,client_id INTEGER,montant INTEGER);INSERT INTO commandes VALUES(1,1,3000),(2,2,8000),(3,2,4000),(4,3,7000);";
let ouvrier, moteurs = {};
function executerHorsPage(lang, code, donnees, { fichiers, chemin, entree } = {}) {
  return new Promise(fin => {
    // JavaScript repart d'un ouvrier neuf ; Python et SQL gardent leur moteur chargé.
    const neuf = lang === 'js';
    const w = neuf ? new Worker('worker.js') : (ouvrier ||= new Worker('worker.js'));
    const arreter = () => { w.terminate(); if (w === ouvrier) { ouvrier = null; moteurs = {}; } };
    const pret = neuf || moteurs[lang];
    const minuteur = setTimeout(() => {
      arreter();
      fin({ out: '', err: pret ? 'Arrêté : trop long. Cherche une boucle sans fin.' : 'Le moteur d’exécution n’a pas pu se charger.', indisponible: !pret });
    }, pret ? 8000 : 45000);
    w.onmessage = m => {
      clearTimeout(minuteur);
      const indisponible = !neuf && /importScripts|NetworkError|Failed to (fetch|load)/i.test(m.data.err || '');
      if (neuf) w.terminate(); else if (!indisponible) moteurs[lang] = true;
      if (indisponible) arreter();
      fin({ ...m.data, ...(indisponible && { err: 'Le moteur d’exécution n’a pas pu se charger. Vérifie ta connexion, puis relance.' }), indisponible });
    };
    w.onerror = () => { clearTimeout(minuteur); arreter(); fin({ out: '', err: 'Impossible de lancer l’exécution.', indisponible: true }); };
    w.postMessage({ lang, code, setup: donnees ? DONNEES_SQL : 'SELECT 1;', fichiers, chemin, entree });
  });
}
const erreurCourte = r => r.err.trim().split('\n').slice(-4).join('\n');

/* ---------- l'espace de travail : gardé sur l'appareil et sur le serveur ---------- */
const cleEspace = cle => `espace:${S.user.id}:${cle}`;
function espaceLocal(cle) { try { return JSON.parse(store.get(cleEspace(cle))) || null; } catch { return null; } }
// La copie du serveur, seulement si elle vient d'un autre appareil et que rien ici n'attend d'être envoyé.
async function espaceDuServeur(cle, local) {
  if (local?.sale) return null;
  const r = await api('espaces/' + cle);
  return r.contenu && r.maj !== local?.sync ? { ...JSON.parse(r.contenu), sync: r.maj } : null;
}
// Pour la vérification : l'espace à jour, sinon celui qu'on reconstruit à partir du code enregistré.
async function chargerEspace(cle, code, lang) {
  const local = espaceLocal(cle);
  const distant = await espaceDuServeur(cle, local).catch(() => null);
  return distant || local || Fichiers.eclater(store.get(`draft:${S.user.id}:${cle}`) || code, lang);
}

// Remplace les numéros de ligne du code assemblé par ceux des fichiers de l'élève.
function situer(rapport, build) {
  if (!build) return rapport;
  const plusieurs = Object.keys(build.tous.f).length > 1;
  for (const c of rapport.criteres) {
    const place = c.ligne && build.carte[c.ligne - 1];
    if (!place) continue;
    [c.fichier, c.ligne] = place;
    c.ou = plusieurs ? `${c.fichier}, ligne ${c.ligne}` : `Ligne ${c.ligne}`;
  }
  return rapport;
}

const ICO = {
  fichier: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v5M14 3v4h4M6 3v18h6M18 15v6M15 18h6"/></svg>',
  dossier: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V5h6l2 2h10v5M3 19h9M18 15v6M15 18h6"/></svg>',
};
const couleurFichier = nom => ({ html: 'h', css: 'c', js: 'j', py: 'p', sql: 's' })[nom.split('.').pop()] || 't';

function studio(root, { code, draftKey: cle, transform = c => c, lang = 'html', donnees = false, onChange = () => {}, onValider }) {
  const F = Fichiers, web = lang === 'html', lancable = lang === 'python' || lang === 'sql';
  const local = espaceLocal(cle);
  let E, pret = false, fini = false, occupe = false, modifie = false, choisi = null, saisie = null, timer, envoi;
  const replies = new Set(), historique = [];
  let position = 0;

  function adopter(espace) {
    E = espace;
    E.cwd = E.cwd && F.estDossier(E, E.cwd) ? E.cwd : '';
    E.actif = E.actif && F.estFichier(E, E.actif) ? E.actif : F.choisirEntree(E, lang);
    E.ouverts = (E.ouverts || [E.actif]).filter(p => p && F.estFichier(E, p));
    if (E.actif && !E.ouverts.includes(E.actif)) E.ouverts.push(E.actif);
  }
  adopter(local || F.eclater(store.get(`draft:${S.user.id}:${cle}`) || code, lang));

  const petit = matchMedia('(max-width:640px)').matches;
  root.innerHTML = `
    <div class="chrono"></div>
    <div class="ide${petit ? ' sans-explorateur' : ''}">
      <div class="explorateur">
        <div class="ex-tete"><b>Explorateur</b>
          <button type="button" data-nf aria-label="Nouveau fichier" title="Nouveau fichier">${ICO.fichier}</button>
          <button type="button" data-nd aria-label="Nouveau dossier" title="Nouveau dossier">${ICO.dossier}</button></div>
        <div class="arbre"></div>
      </div>
      <div class="poste">
        <div class="onglets"><button type="button" class="bascule" data-ex aria-expanded="${!petit}" aria-label="Afficher ou masquer l’explorateur" title="Explorateur">☰<span> Fichiers</span></button><div class="liste"></div><em>Collage désactivé</em></div>
        <div class="editeur"><pre aria-hidden="true"></pre><div class="zone"><pre class="hl" aria-hidden="true"></pre><textarea wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Ton code"></textarea></div></div>
        <p class="vide" hidden>Aucun fichier ouvert. Choisis-en un dans l’explorateur.</p>
      </div>
      <div class="terminal">
        <div class="te-tete"><b>Terminal</b><button type="button" data-aide>Aide</button><button type="button" data-effacer>Effacer</button></div>
        <div class="te-corps"><div class="te-sortie" role="log" aria-live="polite"><div class="info">Tape « aide » pour voir les commandes.</div></div>
          <div class="te-ligne"><span class="te-invite"></span><input type="text" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="send" aria-label="Commande du terminal"></div></div>
      </div>
    </div>
    <div class="barre">
      <span class="petit doux"><span class="cible"></span> <span class="sauve"></span></span>
      <span class="rangee">${web ? '<button type="button" class="sec" data-tel>Voir en grand</button>' : ''}${web || lancable ? '<button type="button" data-run title="Ctrl + Entrée">Exécuter</button>' : ''}</span>
    </div>
    <ul class="journal" aria-live="polite"></ul>
    ${web ? '<div class="telephone"><iframe class="apercu" sandbox="allow-scripts allow-modals" title="Aperçu de ton code"></iframe></div>' : ''}`;

  const area = $('textarea', root), gutter = $('.editeur > pre', root), hl = $('.hl', root), frame = $('iframe', root), journal = $('.journal', root);
  const input = $('.te-ligne input', root), sortie = $('.te-sortie', root), corps = $('.te-corps', root), arbre = $('.arbre', root), ide = $('.ide', root);

  const construire = () => F.construire(E, lang, E.actif || '');
  const invite = () => `${F.afficher(E.cwd)} $`;

  /* --- enregistrement --- */
  const garderIci = () => store.set(cleEspace(cle), JSON.stringify(E));
  async function envoyer() {
    const courant = E, contenu = JSON.stringify({ f: E.f, d: E.d, actif: E.actif, ouverts: E.ouverts, cwd: E.cwd });
    try {
      const { maj } = await api('espaces/' + cle, { contenu });
      courant.sync = maj;
      courant.sale = contenu !== JSON.stringify({ f: courant.f, d: courant.d, actif: courant.actif, ouverts: courant.ouverts, cwd: courant.cwd });
      if (E === courant) garderIci();
      $('.sauve', root).textContent = '· Enregistré';
    } catch { $('.sauve', root).textContent = '· Enregistré sur cet appareil'; }
  }
  function sauver() {
    modifie = E.sale = true;
    E.quand = Date.now();
    garderIci();
    clearTimeout(envoi);
    envoi = setTimeout(envoyer, 1500);
  }

  /* --- affichage --- */
  function annoncer(info) {
    const b = construire();
    $('.cible', root).innerHTML = b ? `Sera vérifié : <b>${esc(b.chemin)}</b>` : `Crée un fichier <b>${F.ENTREES[lang]}</b> pour pouvoir valider.`;
    onChange(b ? b.code : '', info);
  }
  const scroll = () => { gutter.scrollTop = hl.scrollTop = area.scrollTop; hl.scrollLeft = area.scrollLeft; };
  const numeros = () => {
    gutter.textContent = area.value.split('\n').map((_, i) => i + 1).join('\n');
    hl.innerHTML = colorize(area.value);
    scroll();
  };
  function verrouiller() {
    area.readOnly = !pret || fini;
    input.readOnly = !pret || occupe;
    input.disabled = fini;
    $$('[data-nf], [data-nd]', root).forEach(b => { b.disabled = !pret || fini; });
    ide.classList.toggle('fini', fini);
  }
  function noeud(p, dossier, niveau) {
    const nom = F.nomDe(p), ouvert = !replies.has(p);
    if (saisie?.renomme === p) return champ(niveau, nom);
    return `<div class="noeud${p === E.actif ? ' actif' : ''}${p === choisi ? ' choisi' : ''}" style="--n:${niveau}">
      <button type="button" class="nom" data-p="${esc(p)}" title="${esc(p)}" ${dossier ? `data-dossier aria-expanded="${ouvert}"` : ''}><i class="${dossier ? 'pli' : 'ext ' + couleurFichier(nom)}">${dossier ? (ouvert ? '▾' : '▸') : ''}</i><span>${esc(nom)}</span></button>
      <button type="button" class="act" data-ren="${esc(p)}" aria-label="Renommer ${esc(nom)}" title="Renommer">✎</button>
      <button type="button" class="act" data-sup="${esc(p)}" aria-label="Supprimer ${esc(nom)}" title="Supprimer">✕</button></div>`;
  }
  const champ = (niveau, valeur = '') => `<div class="noeud" style="--n:${niveau}"><input class="saisie" value="${esc(valeur)}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Nom"></div>`;
  function branche(p, niveau) {
    const { dossiers, fichiers } = F.lister(E, p);
    let h = saisie && !saisie.renomme && saisie.dans === p ? champ(niveau) : '';
    for (const n of dossiers) { const c = F.joindre(p, n); h += noeud(c, true, niveau) + (replies.has(c) ? '' : branche(c, niveau + 1)); }
    for (const n of fichiers) h += noeud(F.joindre(p, n), false, niveau);
    return h;
  }
  function dessiner() {
    arbre.innerHTML = branche('', 0) || '<p class="petit doux">Aucun fichier.</p>';
    // Deux fichiers du même nom : on précise le dossier.
    const precision = p => E.ouverts.some(x => x !== p && F.nomDe(x) === F.nomDe(p)) ? `<small>${esc(F.nomDe(F.dossierDe(p)) || 'racine')}</small>` : '';
    $('.liste', root).innerHTML = E.ouverts.map(p => `<span class="tab${p === E.actif ? ' actif' : ''}"><button type="button" data-tab="${esc(p)}" title="${esc(p)}">${esc(F.nomDe(p))}${precision(p)}</button><button type="button" data-fermer="${esc(p)}" aria-label="Fermer ${esc(F.nomDe(p))}">✕</button></span>`).join('');
    // L'onglet ouvert reste visible quand la barre est étroite.
    const liste = $('.liste', root), onglet = $('.tab.actif', liste);
    if (onglet) liste.scrollLeft = onglet.offsetLeft + onglet.offsetWidth - liste.clientWidth;
    $('.editeur', root).hidden = !E.actif;
    $('.vide', root).hidden = !!E.actif;
    $('.te-invite', root).textContent = invite();
    const nouveau = $('.saisie', arbre);
    if (nouveau) brancher(nouveau);
  }
  function charger(p) {
    E.actif = p;
    area.value = p ? E.f[p] : '';
    garde.ancrer();
    area.scrollTop = area.scrollLeft = 0;
    numeros();
  }
  function ouvrir(p) {
    if (!E.ouverts.includes(p)) E.ouverts.push(p);
    for (let d = F.dossierDe(p); d; d = F.dossierDe(d)) replies.delete(d);
    choisi = null;
    charger(p);
    dessiner();
    annoncer();
    sauver();
  }
  // Après une commande ou une action de l'explorateur : remet l'écran d'accord avec les fichiers.
  function rafraichir() {
    if (E.cwd && !F.estDossier(E, E.cwd)) E.cwd = '';
    E.ouverts = E.ouverts.filter(p => F.estFichier(E, p));
    if (!E.actif || !F.estFichier(E, E.actif)) charger(E.ouverts.at(-1) || null);
    else if (area.value !== E.f[E.actif]) charger(E.actif);
    dessiner();
    annoncer();
    plusTard();
  }

  /* --- aperçu et exécution --- */
  const log = (text, kind = '', help = '') => {
    if (journal.children.length > 40) return;
    const li = document.createElement('li');
    li.className = kind;
    li.textContent = text;
    if (help) li.insertAdjacentHTML('beforeend', `<small>${esc(help)}</small>`);
    journal.append(li);
  };
  const ecran = (texte, classe = '') => {
    const div = document.createElement('div');
    div.className = classe;
    div.textContent = texte;
    sortie.append(div);
    while (sortie.children.length > 200) sortie.firstChild.remove();
    corps.scrollTop = corps.scrollHeight;
  };
  const jourLecon = Number(/^jour(\d+)$/.exec(cle)?.[1] || 0);
  async function run(demande) {
    if (lancable) {
      const b = construire();
      if (b) commande(`${lang === 'python' ? 'python' : 'sql'} "/${b.chemin}"`);
      return;
    }
    if (!web) return;
    journal.innerHTML = '';
    const b = construire();
    if (!b) return void (frame.srcdoc = '');
    const ou = (carte, n) => { const [f, l] = carte[n - 1] || [b.chemin, n]; return Object.keys(E.f).length > 1 ? `${f}, ligne ${l}` : `Ligne ${l}`; };
    // demande : clic sur « Exécuter » ou raccourci clavier ; l'erreur rejoint alors la Mémoire.
    const voulu = demande !== undefined && demande !== false;
    const ligneDe = (texte, n) => texte.split('\n')[n - 1];
    for (const [n, message] of diagnose(b.code)) {
      log(`${ou(b.carte, n)} : ${message}`, 'err');
      if (voulu) Memoire.signaler(jourLecon, 'html', message, b.carte[n - 1]?.[1] || n, ligneDe(b.code, n));
    }
    frame.srcdoc = withSpy(transform(b.apercu));
    listeners.set(frame.contentWindow, m => {
      if (m.cma === 'err') {
        log(`${ou(b.carteApercu, m.l)} : ${m.t}`, 'err', explainJs(m.t));
        if (voulu) Memoire.signaler(jourLecon, 'html', m.t, b.carteApercu[m.l - 1]?.[1] || m.l, ligneDe(b.apercu, m.l));
      } else log('console : ' + m.t, m.cma === 'error' ? 'err' : '');
    });
  }
  // Pas d'exécution automatique avec une boucle ou une boîte de dialogue : on attend le bouton.
  function plusTard() {
    clearTimeout(timer);
    const b = web && construire();
    if (web && !/\b(for|while)\s*\(|\bdo\s*\{|\b(alert|prompt|confirm)\s*\(/.test(b?.apercu || '')) timer = setTimeout(() => root.isConnected && run(), 600);
  }

  /* --- terminal --- */
  const etat = { get espace() { return E; }, get cwd() { return E.cwd; }, set cwd(v) { E.cwd = v; }, ancien: '', historique };
  // Reporte dans l'espace ce que le programme a créé, modifié ou supprimé.
  function fusionner(avant, apres) {
    for (const [p, v] of Object.entries(apres.f)) if (p !== '__proto__' && avant.f[p] !== v) E.f[p] = v;
    for (const p of Object.keys(avant.f)) if (!(p in apres.f)) delete E.f[p];
    E.d = [...E.d.filter(x => !avant.d.includes(x) || apres.d.includes(x)), ...apres.d.filter(x => !avant.d.includes(x) && !E.d.includes(x))];
  }
  const io = {
    ouvrir,
    effacer: () => { sortie.textContent = ''; },
    valider: () => {
      const ici = F.joindre(E.cwd, F.ENTREES[lang]);
      if (F.estFichier(E, ici)) ouvrir(ici);
      if (!construire()) return ecran(`Crée d’abord un fichier ${F.ENTREES[lang]}.`, 'err');
      if (!onValider) return ecran('Utilise le bouton de validation en bas de la page.', 'info');
      ecran(`Envoi de ${construire().chemin} à la vérification…`, 'info');
      setTimeout(onValider);
    },
    lancer: async ({ type, chemin, entree }) => {
      const avant = { f: { ...E.f }, d: [...E.d] };
      if (type !== 'js' && !moteurs[type]) ecran('Chargement du moteur… le premier lancement peut prendre un moment.', 'info');
      const r = await executerHorsPage(type, E.f[chemin], donnees, { fichiers: avant, chemin, entree });
      if (r.fichiers) fusionner(avant, r.fichiers);
      const out = r.out || (r.err ? '' : '(aucun affichage)');
      const err = r.err && (type === 'js' ? r.err : erreurCourte(r));
      if (err && !r.indisponible) Memoire.signaler(jourLecon, type, err);
      return { out, err };
    },
  };
  async function commande(ligne) {
    if (occupe || !pret) return;
    ecran(`${invite()} ${ligne}`, 'cmd');
    if (!ligne.trim()) return;
    if (historique.at(-1) !== ligne) historique.push(ligne);
    position = historique.length;
    occupe = true;
    verrouiller();
    const avant = JSON.stringify([E.f, E.d, E.cwd]);
    try { await F.executer(etat, ligne, io, ecran); } catch (e) { ecran(e.message, 'err'); }
    occupe = false;
    verrouiller();
    if (JSON.stringify([E.f, E.d, E.cwd]) !== avant) {
      sauver();
      if (root.isConnected) rafraichir();
    }
    corps.scrollTop = corps.scrollHeight;
  }

  /* --- éditeur --- */
  const garde = sansCollage(area, () => {
    if (!E.actif) return;
    E.f[E.actif] = area.value;
    // Après un retour à la ligne, on revient au bord gauche (sinon le premier caractère reste caché).
    const colonne = area.selectionStart - area.value.lastIndexOf('\n', area.selectionStart - 1) - 1;
    if (colonne * 9 < area.clientWidth - 40) area.scrollLeft = 0;
    numeros();
    sauver();
    annoncer();
    plusTard();
  });
  area.addEventListener('scroll', scroll);
  let echappe = false;
  area.addEventListener('keydown', e => {
    if (e.key === 'Escape') { echappe = true; return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); envoyer(); run(); return; }
    if (area.readOnly) return;
    const python = E.actif?.endsWith('.py');
    if (e.key === 'Tab' && !e.shiftKey && !echappe) { e.preventDefault(); document.execCommand('insertText', false, python ? '    ' : '  '); }
    if (e.key === 'Enter' && !e.ctrlKey) {
      e.preventDefault();
      const ligne = area.value.slice(0, area.selectionStart).split('\n').pop();
      const plus = python && ligne.trimEnd().endsWith(':') ? '    ' : '';
      document.execCommand('insertText', false, '\n' + ligne.match(/^\s*/)[0] + plus);
    }
    echappe = false;
  });

  const gardeTerminal = sansCollage(input, () => {});
  const ecrireCommande = v => { input.value = v; gardeTerminal.ancrer(); input.setSelectionRange(v.length, v.length); };
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); if (occupe || !pret) return; const ligne = input.value; ecrireCommande(''); commande(ligne); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      position = Math.max(0, Math.min(historique.length, position + (e.key === 'ArrowUp' ? -1 : 1)));
      ecrireCommande(historique[position] || '');
    } else if (e.key === 'Tab' && !e.shiftKey && input.value) {
      e.preventDefault();
      const r = F.completer(E, E.cwd, input.value);
      ecrireCommande(r.ligne);
      if (r.choix) ecran(r.choix.join('  '), 'info');
    } else if (e.ctrlKey && e.key === 'l') { e.preventDefault(); io.effacer(); }
  });
  corps.addEventListener('click', () => { if (!String(getSelection())) input.focus({ preventScroll: true }); });
  $('[data-aide]', root).onclick = () => commande('aide');
  $('[data-effacer]', root).onclick = io.effacer;

  /* --- explorateur et onglets --- */
  const tenter = action => { try { action(); return true; } catch (e) { toast(e.message, true); return false; } };
  function brancher(champNom) {
    let fait = false;
    const terminer = valider => {
      if (fait) return;
      fait = true;
      const nom = champNom.value.trim(), s = saisie;
      saisie = null;
      if (!valider || !nom) return dessiner();
      let ouvrirEnsuite = null;
      const ok = tenter(() => {
        if (nom.includes('/')) throw new Error('Un nom ne contient pas de « / ».');
        const cible = F.joindre(s.dans, nom);
        if (cible === s.renomme) return;
        if (F.estFichier(E, cible) || F.estDossier(E, cible)) throw new Error(`« ${nom} » existe déjà ici.`);
        if (s.renomme) {
          const bouge = p => F.dedans(p, s.renomme) ? cible + p.slice(s.renomme.length) : p;
          F.copier(E, s.renomme, cible, true);
          E.ouverts = E.ouverts.map(bouge);
          E.cwd = bouge(E.cwd);
          if (E.actif) E.actif = bouge(E.actif);
        } else if (s.type === 'dossier') { F.creerDossier(E, cible); choisi = cible; }
        else { F.ecrire(E, cible, ''); ouvrirEnsuite = cible; }
      });
      if (!ok) return dessiner();
      sauver();
      if (ouvrirEnsuite) { ouvrir(ouvrirEnsuite); area.focus({ preventScroll: true }); plusTard(); } else rafraichir();
    };
    champNom.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); terminer(true); }
      if (e.key === 'Escape') terminer(false);
    });
    champNom.addEventListener('blur', () => { if (champNom.isConnected) terminer(!!champNom.value.trim()); });
    champNom.focus({ preventScroll: true });
    champNom.select();
  }
  const demander = type => {
    const dans = choisi !== null && F.estDossier(E, choisi) ? choisi : F.dossierDe(E.actif || '');
    replies.delete(dans);
    saisie = { type, dans };
    ide.classList.remove('sans-explorateur');
    dessiner();
  };
  $('[data-nf]', root).onclick = () => demander('fichier');
  $('[data-nd]', root).onclick = () => demander('dossier');
  $('[data-ex]', root).onclick = e => { const cache = ide.classList.toggle('sans-explorateur'); e.currentTarget.setAttribute('aria-expanded', !cache); };
  arbre.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) { if (!e.target.closest('input')) { choisi = ''; dessiner(); } return; }
    if (!pret) return;
    if (b.dataset.ren !== undefined) {
      if (fini) return;
      saisie = { renomme: b.dataset.ren, dans: F.dossierDe(b.dataset.ren) };
      dessiner();
    } else if (b.dataset.sup !== undefined) {
      const p = b.dataset.sup;
      if (fini || !confirm(`Supprimer « ${F.nomDe(p)} »${F.estDossier(E, p) ? ' et tout son contenu' : ''} ?`)) return;
      if (E.cwd && F.dedans(E.cwd, p)) E.cwd = F.dossierDe(p);
      if (tenter(() => F.supprimer(E, p, true))) { choisi = null; sauver(); rafraichir(); }
    } else if ('dossier' in b.dataset) {
      const p = b.dataset.p;
      if (replies.has(p)) replies.delete(p); else replies.add(p);
      choisi = p;
      dessiner();
    } else ouvrir(b.dataset.p);
  });
  $('.liste', root).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.tab !== undefined) return ouvrir(b.dataset.tab);
    const p = b.dataset.fermer;
    E.ouverts = E.ouverts.filter(x => x !== p);
    if (p === E.actif) charger(E.ouverts.at(-1) || null);
    dessiner();
    annoncer();
    sauver();
  });

  decompte($('.chrono', root), [area, input], f => { fini = f; verrouiller(); });
  $('[data-run]', root)?.addEventListener('click', run);
  $('[data-tel]', root)?.addEventListener('click', e => {
    const large = frame.parentElement.classList.toggle('large');
    e.target.textContent = large ? 'Voir en téléphone' : 'Voir en grand';
    run();
  });

  // Si on travaillait ici il y a moins de dix minutes, on écrit tout de suite ;
  // sinon on attend de savoir si un autre appareil a une version plus récente.
  pret = !!local && (!!local.sale || Date.now() - local.quand < 6e5);
  if (!pret) $('.sauve', root).textContent = '· Chargement de tes fichiers…';
  charger(E.actif);
  dessiner();
  verrouiller();
  annoncer();
  if (web) run();
  Promise.race([espaceDuServeur(cle, local), new Promise(r => setTimeout(r, 4000, null))])
    .catch(() => null)
    .then(distant => {
      if (distant && !modifie) {
        adopter(distant);
        garderIci();
        charger(E.actif);
        dessiner();
        annoncer({ chargement: true });
        if (web) run();
      } else if (E.sale) envoyer();
      if (!pret) $('.sauve', root).textContent = '';
      pret = true;
      verrouiller();
    });

  return {
    get value() { return construire()?.code || ''; },
    get apercu() { return construire()?.apercu || ''; },
    construire, run, frame, log,
    allerLigne(n, fichier) {
      if (fichier && F.estFichier(E, fichier) && fichier !== E.actif) ouvrir(fichier);
      const lignes = area.value.split('\n'), debut = lignes.slice(0, n - 1).join('\n').length + (n > 1 ? 1 : 0);
      area.focus();
      area.setSelectionRange(debut, debut + (lignes[n - 1]?.length || 0));
      area.scrollTop = Math.max(0, (n - 4) * 22);
      area.scrollIntoView({ block: 'center' });
      scroll();
    },
  };
}
