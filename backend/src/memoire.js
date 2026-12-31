// La Mémoire : chaque difficulté d'un élève devient une fiche à garder et à revoir.
// Tout est rangé dans sa ligne « memoire » de la table espaces : aucune table à créer.
// L'interface ne peut pas écrire cette ligne directement (voir CLE_ESPACE dans server.js).
const crypto = require('crypto');
const modeles = require('../data/fiches');
const explications = require('../data/quiz-explications');
const { JOURS_ANATOMIES } = require('../public/anatomies');

// Révisions espacées : 1, 3, 7, 14 puis 30 jours. Après cinq réussites, la fiche est acquise.
const ECARTS = [1, 3, 7, 14, 30];
const MAX_FICHES = 150;
// Jour du Bénin (UTC+1, sans heure d'été).
const jourBenin = (plus = 0) => new Date(Date.now() + 3600e3 + plus * 86400e3).toISOString().slice(0, 10);
const empreinte = texte => crypto.createHash('sha1').update(String(texte)).digest('hex').slice(0, 12);
const court = (v, n = 220) => String(v ?? '').slice(0, n);
const derniereLigne = m => String(m).trim().split('\n').filter(l => l.trim()).pop() || '';

/* ---------- reconnaître l'erreur ---------- */
const REGLES = {
  python: [
    ['py-guillemet', /unterminated (triple-quoted )?(f-)?string|EOL while scanning|guillemet n’est pas refermé/i],
    ['py-parenthese', /was never closed|unmatched|closing parenthesis|« [([{}\])] »/],
    ['py-deux-points', /expected ':'|Il manque « : »/],
    ['py-indentation', /IndentationError|TabError|indented block|unindent|unexpected indent|Décale de 4/],
    ['py-nom', /NameError|est mal écrit\. Écris « print »/],
    ['py-type', /TypeError/], ['py-valeur', /ValueError/], ['py-index', /IndexError/], ['py-cle', /KeyError/],
    ['py-zero', /ZeroDivisionError/], ['py-attribut', /AttributeError/], ['py-fichier', /FileNotFoundError/],
    ['py-module', /ModuleNotFoundError|ImportError/],
    ['py-syntaxe', /SyntaxError|invalid syntax/],
    ['py-boucle', /boucle sans fin|trop long|KeyboardInterrupt/],
  ],
  sql: [
    ['sql-apostrophe', /apostrophe|unrecognized token/i],
    ['sql-faute-frappe', /est mal écrit/],
    ['sql-point-virgule', /Il manque « ; »/],
    ['sql-table', /no such table/i],
    ['sql-colonne', /no such column|has no column/i],
    ['sql-existe', /already exists/i],
    ['sql-unique', /UNIQUE constraint/i],
    ['sql-notnull', /NOT NULL constraint/i],
    ['sql-fk', /FOREIGN KEY constraint/i],
    ['sql-valeurs', /values for \d+ columns|values were supplied|number of values/i],
    ['sql-agregat', /misuse of aggregate/i],
    ['sql-parenthese', /« [()] »/],
    ['sql-syntaxe', /syntax error|incomplete input/i],
  ],
  html: [
    ['css-propriete', /CSS : la propriété/],
    ['css-point-virgule', /CSS : point-virgule/],
    ['css-accolade', /CSS : il (manque|y a) une accolade/],
    ['html-commentaire', /Commentaire <!--/],
    ['html-balise-inachevee', /n’est pas terminée/],
    ['html-fermante-orpheline', /ferme une balise qui n’a pas été ouverte/],
    ['html-non-fermee', /n’est jamais fermée|pas bien ouverte ou fermée|doit avoir son/],
    ['html-balise-inconnue', /La balise <[^>]*> n’existe pas/],
    ['html-structure', /Ton travail correspond à/],
    ['js-faute-frappe', /JavaScript : « .* » est mal écrit/],
    ['js-non-defini', /is not defined|can.t find variable/i],
    ['js-null', /cannot (read|set) propert|can.t access property|is not an object|of (null|undefined)|is (null|undefined)\b/i],
    ['js-pas-fonction', /not a function/i],
    ['js-constante', /assignment to constant|invalid assignment to const|read-only|readonly property/i],
    ['js-redeclare', /already been declared|redefinition|redeclaration/i],
    ['js-pile', /call stack|stack overflow|too much recursion/i],
    ['js-boucle', /boucle sans fin|trop long|interrupted/i],
    ['js-json', /JSON|expecting property name/i],
    ['js-syntaxe', /SyntaxError|syntaxe|unexpected|missing|invalid|expecting|unterminated/i],
  ],
};
REGLES.js = REGLES.html;

// Renvoie le nom de la fiche à utiliser, ou null si le message ne désigne aucune erreur connue.
function classer(message, lang, execution = false) {
  const texte = lang === 'python' ? derniereLigne(message) || String(message) : String(message);
  const trouve = (REGLES[lang] || []).find(([, motif]) => motif.test(texte));
  return trouve ? trouve[0] : execution && texte.trim() ? 'execution' : null;
}
const groupeDe = notion => ({ css: 'css', js: 'js', py: 'python', sql: 'sql' }[notion.split('-')[0]] || 'html');

/* ---------- quelle planche pour un point de consigne ---------- */
const PLANCHES_MOTIF = [
  [/preventDefault|submit/, 'formulaire-js'], [/addEventListener/, 'evenement'], [/createElement|\.append/, 'creer-element'],
  [/localStorage|JSON/, 'stockage'], [/fetch|await/, 'fetch'], [/getElementById|querySelector/, 'selection'],
  [/<a\b|href/, 'lien'], [/<img|alt=/, 'image'], [/<ul|<ol|<li/, 'liste'], [/<table|<t[rdh]\b/, 'tableau'],
  [/<form|<label|<input|required/, 'formulaire'], [/header|<nav|<main|footer|section|article/, 'semantique'],
  [/@media/, 'media'], [/flex/, 'flex'], [/grid/, 'grid'], [/var\\\(|--\[a-z/, 'variable-css'], [/padding|margin|border|box-sizing/, 'boite'],
];
const PLANCHES_PROJET = [
  [/localStorage|enregistr|recharg/i, 'stockage'], [/événement/i, 'evenement'], [/formulaire|label|saisie/i, 'formulaire'],
  [/bouton/i, 'evenement'], [/liste|tableau/i, 'liste'], [/fonction/i, 'fonction'], [/condition/i, 'condition'],
  [/flex|grid/i, 'flex'], [/téléphone|@media/i, 'media'], [/image|alt/i, 'image'], [/lien/i, 'lien'],
  [/règles? de style|couleur|style/i, 'regle-css'], [/<header>|<main>|<article>/i, 'semantique'], [/<h[12]>|titre/i, 'titres'],
  [/viewport|doctype|onglet/i, 'page'],
];
const plancheDe = (table, texte, defaut) => table.find(([m]) => m.test(texte))?.[1] || defaut;
const plancheDuJour = jour => (JOURS_ANATOMIES[jour]?.[0] || '1:element').replace(/^\d+:/, '');

/* ---------- ce qu'on retient d'une vérification ---------- */
function signauxDeVerification(d, rapport) {
  const rates = rapport.criteres.filter(c => !c.ok && !/encore celui du départ/.test(c.titre));
  const notions = [], consignes = [];
  for (const c of rates) {
    const execution = /plante à l’exécution|s’arrête sur une erreur/.test(c.titre);
    const notion = c.ligne || execution || /syntaxe|La balise|Ton travail correspond/.test(c.titre)
      ? classer(c.titre.replace(/^Ton code plante à l’exécution : /, '').split('\n Then')[0], d.lang === 'texte' ? '' : d.lang, execution) : null;
    if (notion) {
      notions.push({ cle: 'n:' + notion, type: 'notion', notion, jour: d.day,
        detail: { message: court(derniereLigne(c.titre.split('\n Then')[0])), ligne: c.ligne || undefined, avant: c.avant === undefined ? undefined : court(c.avant), apres: c.apres === undefined ? undefined : court(c.apres) } });
    } else if (!c.ligne) {
      const motif = d.checks.find(x => x[0] === c.titre)?.[1] || '';
      consignes.push({ cle: `c:${d.day}:${empreinte(c.titre)}`, type: 'consigne', jour: d.day,
        detail: { titre: court(c.titre), forme: c.forme && court(c.forme, 300), planche: plancheDe(PLANCHES_MOTIF, motif, plancheDuJour(d.day)) } });
    }
  }
  // Avec une faute d'écriture, les points manquants en sont souvent la conséquence : on garde la cause.
  return (notions.length ? notions : consignes).slice(0, 6);
}

function creerMemoire({ db, days }) {
  const jourNumero = n => days.find(d => d.day === n);
  const contenuVide = () => ({ fiches: [] });
  const relire = texte => { try { const m = JSON.parse(texte); if (Array.isArray(m.fiches)) return m; } catch { /* vide */ } return contenuVide(); };

  async function lire(uid) {
    const { rows } = await db.query("SELECT contenu FROM espaces WHERE user_id=$1 AND cle='memoire'", [uid]);
    return rows[0] ? relire(rows[0].contenu) : contenuVide();
  }
  // Lecture et écriture d'un seul tenant : deux demandes en même temps ne s'effacent pas.
  async function modifier(uid, changer) {
    const c = await db.connect();
    try {
      await c.query('BEGIN');
      await c.query("INSERT INTO espaces(user_id,cle,contenu) VALUES($1,'memoire',$2) ON CONFLICT DO NOTHING", [uid, JSON.stringify(contenuVide())]);
      const { rows } = await c.query("SELECT contenu FROM espaces WHERE user_id=$1 AND cle='memoire' FOR UPDATE", [uid]);
      const memoire = relire(rows[0].contenu);
      const resultat = changer(memoire);
      await c.query("UPDATE espaces SET contenu=$2, maj=now() WHERE user_id=$1 AND cle='memoire'", [uid, JSON.stringify(memoire)]);
      await c.query('COMMIT');
      return resultat;
    } catch (e) {
      await c.query('ROLLBACK').catch(() => {});
      throw e;
    } finally {
      c.release();
    }
  }
  // La Mémoire est une aide : si elle échoue, la leçon continue normalement.
  const discret = async (action, defaut) => { try { return await action(); } catch (e) { console.error('Mémoire :', e.message); return defaut; } };

  function ajouter(memoire, signal) {
    const maintenant = new Date().toISOString();
    let f = memoire.fiches.find(x => x.cle === signal.cle);
    if (!f) {
      f = { id: empreinte(signal.cle), cle: signal.cle, type: signal.type, n: signal.notion, j: [], fois: 0, prem: maintenant, note: '' };
      memoire.fiches.push(f);
    }
    // La même erreur renvoyée deux fois de suite ne compte qu'une fois.
    if (!f.fois || JSON.stringify(f.d) !== JSON.stringify(signal.detail) || Date.now() - Date.parse(f.der) > 6e5) f.fois++;
    if (signal.jour && !f.j.includes(signal.jour)) f.j.push(signal.jour);
    Object.assign(f, { d: signal.detail, der: maintenant, sur: false, niv: 0, rev: jourBenin(1) });
    if (memoire.fiches.length > MAX_FICHES) {
      memoire.fiches.sort((a, b) => (b.niv >= ECARTS.length) - (a.niv >= ECARTS.length) || Date.parse(a.der) - Date.parse(b.der)).shift();
    }
  }
  const noter = (uid, signaux) => signaux.length
    ? discret(() => modifier(uid, m => signaux.forEach(s => ajouter(m, JSON.parse(JSON.stringify(s))))))
    : Promise.resolve();
  const surmonter = (uid, concerne) => discret(() => modifier(uid, m => { for (const f of m.fiches) if (concerne(f)) f.sur = true; }));

  /* ---------- mise en forme d'une fiche pour l'écran ---------- */
  async function quizReussis(uid) {
    const { rows } = await db.query('SELECT day FROM etapes WHERE user_id=$1 AND quiz UNION SELECT day FROM progress WHERE user_id=$1', [uid]);
    return new Set(rows.map(r => r.day));
  }
  function composer(f, reussis) {
    const base = {
      id: f.id, fois: f.fois, jours: f.j, surmontee: !!f.sur, niveau: f.niv, acquise: f.niv >= ECARTS.length,
      aRevoir: f.niv < ECARTS.length && f.rev <= jourBenin(), prochaine: f.rev, derniere: f.der, note: f.note || '',
    };
    if (f.type === 'notion') {
      const modele = modeles[f.n] || modeles.execution;
      return { ...base, ...modele, groupe: modeles[f.n] ? groupeDe(f.n) : 'html', exemple: f.d };
    }
    if (f.type === 'quiz') {
      const jour = jourNumero(f.d.jour), q = jour?.questions?.[f.d.q];
      if (!q) return null; // la question n'existe plus
      const [question, choix, juste] = q;
      // La bonne réponse ne part qu'après un quiz réussi.
      const vu = reussis.has(f.d.jour), bonne = vu ? choix[juste] : undefined, choisi = choix[f.d.choisi];
      const explication = vu ? (jour.detailed && explications[f.d.jour]?.[f.d.q]) || 'On progresse en pratiquant puis en corrigeant : chaque erreur montre quoi revoir.' : undefined;
      return {
        ...base, groupe: 'quiz', titre: question, quiz: { question, choisi, bonne, explication },
        pourquoi: `${choisi ? `Tu avais répondu « ${choisi} ». ` : ''}${vu ? explication : 'La bonne réponse et son explication s’affichent dès que tu réussis le quiz.'}`,
        eviter: 'Retrouve la partie du cours qui en parle et redis-la avec tes mots, sans regarder.',
        retenir: vu ? `${question} → ${bonne}` : 'Réussis d’abord le quiz de ce jour.', anatomie: plancheDuJour(f.d.jour),
      };
    }
    if (f.type === 'projet') {
      return {
        ...base, groupe: 'projet', titre: 'Projet : ' + f.d.titre,
        pourquoi: f.d.conseil || 'Au moment de l’envoi, ce point manquait à ton projet ou ne fonctionnait pas.',
        eviter: 'Avant d’envoyer, essaie ton projet comme un visiteur : chaque élément doit se voir et marcher.',
        retenir: 'Ce qui ne se voit pas ou ne fonctionne pas ne compte pas.', anatomie: f.d.planche,
      };
    }
    return {
      ...base, groupe: 'consigne', titre: 'Point de consigne : ' + f.d.titre,
      pourquoi: 'En validant, ton code ne contenait pas encore ce point sous la forme attendue : soit il manquait, soit il était écrit autrement (orthographe, guillemets, ordre).',
      eviter: 'Avant de valider, relis « Ton code devra » et montre du doigt la ligne qui répond à chaque point.',
      retenir: 'Un point de la consigne = une ligne précise dans mon code.', anatomie: f.d.planche, exemple: { forme: f.d.forme },
    };
  }
  async function composees(uid, filtre = () => true) {
    const [memoire, reussis] = await Promise.all([lire(uid), quizReussis(uid)]);
    return memoire.fiches.filter(filtre).map(f => composer(f, reussis)).filter(Boolean)
      .sort((a, b) => String(b.derniere).localeCompare(String(a.derniere)));
  }

  return {
    quizRate: (uid, day, faux, reponses) => noter(uid, faux.map(i => ({
      cle: 'q:' + empreinte(jourNumero(day).questions[i][0]), type: 'quiz', jour: day,
      detail: { jour: day, q: i, choisi: Number.isInteger(reponses[i]) ? reponses[i] : -1 },
    }))),
    quizReussi: (uid, day) => surmonter(uid, f => f.type === 'quiz' && f.j.includes(day)),
    async verification(uid, d, rapport) {
      if (!rapport.ok) return noter(uid, signauxDeVerification(d, rapport));
      await surmonter(uid, f => f.j.includes(d.day));
      rapport.bilan = await discret(() => composees(uid, f => f.j.includes(d.day)), []);
    },
    async projet(uid, slug, rapport) {
      const prefixe = `p:${slug}:`;
      if (rapport.ok) return surmonter(uid, f => f.cle.startsWith(prefixe));
      return noter(uid, rapport.criteres.filter(c => !c.ok && !/copie de celui/.test(c.titre)).slice(0, 6).map(c => ({
        cle: prefixe + empreinte(c.titre), type: 'projet', jour: 0,
        detail: { titre: court(c.titre), conseil: c.conseil && court(c.conseil, 400), planche: plancheDe(PLANCHES_PROJET, c.titre, 'debogage') },
      })));
    },
    resume: uid => discret(async () => {
      const { fiches } = await lire(uid), aujourdhui = jourBenin();
      return { total: fiches.length, aRevoir: fiches.filter(f => f.niv < ECARTS.length && f.rev <= aujourdhui).length };
    }, { total: 0, aRevoir: 0 }),
    // Les pièges déjà rencontrés dans le même langage : rappelés avant de pratiquer.
    rappels: (uid, d) => discret(async () => {
      const groupes = { html: ['html', 'css', 'js'], python: ['python'], sql: ['sql'] }[d.lang] || [];
      const { fiches } = await lire(uid);
      return fiches.filter(f => f.type === 'notion' && f.niv < ECARTS.length && modeles[f.n] && groupes.includes(groupeDe(f.n)))
        .sort((a, b) => b.fois - a.fois || String(b.der).localeCompare(String(a.der))).slice(0, 3)
        .map(f => ({ titre: modeles[f.n].titre, retenir: modeles[f.n].retenir, fois: f.fois }));
    }, []),

    routes(app, { bad, auth }) {
      app.get('/api/memoire', auth(async (req, res) => res.json({ fiches: await composees(req.user.id) })));
      app.get('/api/memoire/jour/:day', auth(async (req, res) => {
        const day = Number(req.params.day);
        res.json({ fiches: await composees(req.user.id, f => f.j.includes(day)) });
      }));
      // Erreur vue à l'écran pendant la pratique (le navigateur n'envoie que le message et la ligne).
      app.post('/api/memoire/erreur', auth(async (req, res) => {
        const { jour, lang, message, ligne, extrait } = req.body;
        if (!Number.isInteger(jour) || jour < 0 || jour > 90 || !Object.hasOwn(REGLES, lang) || typeof message !== 'string' || !message.trim()) return bad(res, 'Erreur illisible.');
        const notion = classer(message.slice(0, 2000), lang, true);
        if (!notion) return res.json({ ok: false });
        await noter(req.user.id, [{ cle: 'n:' + notion, type: 'notion', notion, jour,
          detail: { message: court(derniereLigne(message)), ligne: Number.isInteger(ligne) && ligne > 0 && ligne < 100000 ? ligne : undefined, avant: typeof extrait === 'string' && extrait.trim() ? court(extrait) : undefined } }]);
        res.json({ ok: true });
      }));
      app.post('/api/memoire/revoir', auth(async (req, res) => {
        const { id, su } = req.body;
        const fiche = await modifier(req.user.id, m => {
          const f = m.fiches.find(x => x.id === id);
          if (!f) return null;
          if (su !== true) Object.assign(f, { niv: 0, rev: jourBenin(1) });
          // Une fiche n'avance que le jour prévu : impossible de tout « acquérir » en une minute.
          else if (f.rev <= jourBenin() && f.niv < ECARTS.length) Object.assign(f, { niv: f.niv + 1, rev: jourBenin(ECARTS[f.niv]) });
          return { niveau: f.niv, prochaine: f.rev };
        });
        return fiche ? res.json(fiche) : bad(res, 'Fiche introuvable.', 404);
      }));
      app.post('/api/memoire/note', auth(async (req, res) => {
        const { id, note } = req.body;
        if (typeof note !== 'string') return bad(res, 'Note illisible.');
        const trouve = await modifier(req.user.id, m => {
          const f = m.fiches.find(x => x.id === id);
          if (f) f.note = note.trim().slice(0, 400);
          return !!f;
        });
        return trouve ? res.json({ ok: true }) : bad(res, 'Fiche introuvable.', 404);
      }));
    },
  };
}

module.exports = { creerMemoire, classer, signauxDeVerification, ECARTS };
