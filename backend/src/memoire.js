// La mémoire des erreurs. Chaque vérification ratée est notée ; quand la leçon ou le projet est validé,
// l'élève reçoit son bilan et des fiches à retenir, qui reviennent ensuite à intervalles de plus en plus longs.
const crypto = require('crypto');
const { FICHES, classer } = require('../data/causes');

// Jours d'attente après chaque révision réussie : 1, puis 3, 7, 14, 30, 60.
const INTERVALLES = [1, 3, 7, 14, 30, 60];
const MAITRISE = 4; // révisions réussies d'affilée
const couper = (s, n = 600) => s === undefined || s === null || s === '' ? null : String(s).slice(0, n);
const empreinte = s => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 12);
const precise = cle => /^(consigne|quiz):/.test(cle); // liée à une demande précise, pas à une famille d'erreurs
const majuscule = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);

module.exports = ({ q, days }) => {
  // La mémoire ne doit jamais empêcher de travailler ni de valider.
  const sansBloquer = async f => { try { return await f(); } catch (e) { console.error('Mémoire :', e.message); return null; } };

  async function noter(uid, source, langue, items) {
    for (const it of items) {
      await q(`INSERT INTO erreurs(user_id,source,cle,cause,langue,titre,avant,apres,conseil)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)
        ON CONFLICT(user_id,source,cle) DO UPDATE SET fois=erreurs.fois+1, titre=EXCLUDED.titre, derniere=now(),
          avant=COALESCE(EXCLUDED.avant,erreurs.avant), apres=COALESCE(EXCLUDED.apres,erreurs.apres), conseil=COALESCE(EXCLUDED.conseil,erreurs.conseil)`,
      [uid, source, it.cle, it.cause, langue, couper(it.titre, 300), couper(it.avant), couper(it.apres), couper(it.conseil)]);
      // L'erreur est revenue : la fiche repart du début.
      await q('UPDATE revisions SET palier=0, revoir=now() WHERE user_id=$1 AND cle=$2', [uid, it.cle]);
    }
  }

  function depuisCriteres(criteres, langue) {
    const items = new Map();
    for (const c of criteres) {
      if (c.ok) continue;
      const r = classer(c, langue);
      if (!r) continue;
      const cle = r.famille ? r.cause : 'consigne:' + empreinte(c.titre);
      if (!items.has(cle)) items.set(cle, { cle, cause: r.cause, titre: c.titre, avant: c.avant, apres: r.famille ? c.apres : c.forme, conseil: c.conseil });
    }
    return [...items.values()].slice(0, 12);
  }

  // Une vérification ratée : on compte l'essai et on retient ce qui a manqué.
  const echec = (uid, source, langue, criteres) => sansBloquer(async () => {
    await q('INSERT INTO essais(user_id,source,n) VALUES($1,$2,1) ON CONFLICT(user_id,source) DO UPDATE SET n=essais.n+1', [uid, source]);
    await noter(uid, source, langue, depuisCriteres(criteres, langue));
  });

  // Les réponses fausses d'un quiz. La bonne réponse n'est montrée qu'une fois le jour validé.
  const quizRate = (uid, d, faux, reponses) => sansBloquer(() => noter(uid, 'jour-' + d.day, d.lang,
    faux.map(i => {
      const [question, choix, bonne] = d.questions[i];
      return { cle: `quiz:${d.day}:${i}`, cause: 'quiz', titre: question, avant: choix[reponses[i]] && 'Tu avais répondu : ' + choix[reponses[i]], apres: choix[bonne] };
    })));

  async function validees(uid) {
    const jours = await q('SELECT day FROM progress WHERE user_id=$1', [uid]);
    const projets = await q("SELECT slug FROM projects WHERE user_id=$1 AND status='valide'", [uid]);
    return new Set([...jours.map(r => 'jour-' + r.day), ...projets.map(r => 'projet-' + r.slug)]);
  }

  function carte(lignes) {
    const derniere = lignes.at(-1);
    const f = FICHES[derniere.cause] || FICHES.consigne;
    const memeChamp = champ => [...lignes].reverse().find(l => l[champ])?.[champ] || null;
    const jours = [...new Set(lignes.filter(l => l.source.startsWith('jour-')).map(l => Number(l.source.slice(5))))].sort((a, b) => a - b);
    const palier = derniere.palier || 0;
    return {
      cle: derniere.cle,
      genre: derniere.cle.startsWith('quiz:') ? 'quiz' : derniere.cle.startsWith('consigne:') ? 'consigne' : 'erreur',
      titre: precise(derniere.cle) ? majuscule(derniere.titre) : f.titre,
      message: derniere.titre,
      piege: f.titre,
      pourquoi: f.pourquoi, regle: f.regle, reflexe: f.reflexe, astuce: f.astuce,
      avant: memeChamp('avant'), apres: memeChamp('apres'), conseil: memeChamp('conseil'),
      fois: lignes.reduce((n, l) => n + l.fois, 0),
      sources: [...new Set(lignes.map(l => l.source))],
      jours, jour: jours.at(-1) || null,
      langue: derniere.langue,
      note: derniere.note || '',
      palier, maitrisee: palier >= MAITRISE,
      revoir: derniere.revoir,
      aReviser: !derniere.revoir || new Date(derniere.revoir) <= new Date(),
      derniere: derniere.derniere,
    };
  }

  // Les fiches de l'élève (uniquement ce qui vient de travaux validés) et ce qui attend encore.
  async function lire(uid) {
    const lignes = await q(`SELECT e.*, r.palier, r.revoir, r.note FROM erreurs e
      LEFT JOIN revisions r ON r.user_id=e.user_id AND r.cle=e.cle WHERE e.user_id=$1 ORDER BY e.derniere`, [uid]);
    const ok = await validees(uid);
    const groupes = new Map(), attente = new Map();
    for (const l of lignes) {
      if (!ok.has(l.source)) { attente.set(l.source, (attente.get(l.source) || 0) + 1); continue; }
      if (!groupes.has(l.cle)) groupes.set(l.cle, []);
      groupes.get(l.cle).push(l);
    }
    const fiches = [...groupes.values()].map(carte)
      .sort((a, b) => b.aReviser - a.aReviser || b.fois - a.fois || new Date(b.derniere) - new Date(a.derniere));
    return { fiches, enAttente: [...attente].map(([source, n]) => ({ source, n })), lignes };
  }

  // Le bilan d'une leçon ou d'un projet validé.
  async function bilan(uid, source) {
    const { fiches, lignes } = await lire(uid);
    const [essai] = await q('SELECT n FROM essais WHERE user_id=$1 AND source=$2', [uid, source]);
    const ici = fiches.filter(f => f.sources.includes(source)).map(f => ({
      ...f, ici: lignes.filter(l => l.source === source && l.cle === f.cle).reduce((n, l) => n + l.fois, 0),
    })).sort((a, b) => b.ici - a.ici);
    const d = source.startsWith('jour-') ? days.find(x => x.day === Number(source.slice(5))) : null;
    return {
      source, titre: d ? `Jour ${d.day} : ${d.title}` : null,
      essais: essai?.n || 0,
      fiches: ici,
      // Sans aucune difficulté, on donne les pièges classiques de la leçon à garder en tête.
      pieges: ici.length ? [] : (d?.errors || []).map(([signe, cause, correction]) => ({ signe, cause, correction })),
    };
  }

  const bilanSur = (uid, source) => sansBloquer(() => bilan(uid, source));
  const aReviser = uid => sansBloquer(async () => (await lire(uid)).fiches.filter(f => f.aReviser).length).then(n => n || 0);

  // Après une vérification : raté, on retient les erreurs ; réussi, on joint le bilan.
  async function noterRapport(uid, source, langue, rapport) {
    if (!rapport.ok) return echec(uid, source, langue, rapport.criteres);
    rapport.bilan = await bilanSur(uid, source);
  }
  const resume = uid => sansBloquer(async () => {
    const { fiches } = await lire(uid);
    return { total: fiches.length, aRevoir: fiches.filter(f => f.aReviser).length };
  }).then(r => r || { total: 0, aRevoir: 0 });
  const rappels = (uid, d) => sansBloquer(async () => (await lire(uid)).fiches
    .filter(f => f.langue === d.lang && f.genre !== 'quiz')
    .sort((a, b) => a.maitrisee - b.maitrisee || b.fois - a.fois).slice(0, 3)
    .map(({ titre, regle, reflexe, fois }) => ({ titre, regle, reflexe, fois }))).then(r => r || []);

  function routes(app, { h, bad, auth, jourOuvert }) {
    app.get('/api/memoire', auth(async (req, res) => {
      const { fiches, enAttente } = await lire(req.user.id);
      res.json({ fiches, enAttente, aReviser: fiches.filter(f => f.aReviser).length, maitrisees: fiches.filter(f => f.maitrisee).length });
    }));

    app.get('/api/memoire/bilan/:source', auth(async (req, res) => {
      const { source } = req.params;
      if (!(await validees(req.user.id)).has(source)) return bad(res, 'Le bilan arrive quand ce travail est validé.', 403);
      res.json(await bilan(req.user.id, source));
    }));

    // Avant la pratique : les erreurs à ne pas refaire, dans le même langage.
    app.get('/api/memoire/rappels/:day', jourOuvert(async (req, res, d) => {
      const { fiches } = await lire(req.user.id);
      res.json(fiches.filter(f => f.langue === d.lang && f.genre !== 'quiz')
        .sort((a, b) => a.maitrisee - b.maitrisee || b.fois - a.fois).slice(0, 3)
        .map(({ titre, regle, reflexe, fois }) => ({ titre, regle, reflexe, fois })));
    }));

    app.post('/api/memoire/revision', auth(async (req, res) => {
      const fiche = (await lire(req.user.id)).fiches.find(f => f.cle === req.body.cle);
      if (!fiche) return bad(res, 'Fiche introuvable.', 404);
      const su = req.body.su === true;
      // Réviser en avance ne fait pas monter de palier : on ne maîtrise pas en cliquant six fois de suite.
      if (su && !fiche.aReviser) return res.json({ palier: fiche.palier, revoir: fiche.revoir });
      const palier = su ? Math.min(fiche.palier + 1, INTERVALLES.length) : 0;
      const attente = su ? INTERVALLES[palier - 1] : 1;
      const [r] = await q(`INSERT INTO revisions(user_id,cle,palier,revoir) VALUES($1,$2,$3,now() + make_interval(days => $4))
        ON CONFLICT(user_id,cle) DO UPDATE SET palier=$3, revoir=now() + make_interval(days => $4) RETURNING palier,revoir`,
      [req.user.id, fiche.cle, palier, attente]);
      res.json(r);
    }));

    // « Avec mes mots » : réécrire la règle soi-même aide à la retenir.
    app.post('/api/memoire/note', auth(async (req, res) => {
      const cle = String(req.body.cle || '').slice(0, 80);
      const [existe] = await q('SELECT 1 FROM erreurs WHERE user_id=$1 AND cle=$2 LIMIT 1', [req.user.id, cle]);
      if (!existe) return bad(res, 'Fiche introuvable.', 404);
      await q(`INSERT INTO revisions(user_id,cle,note) VALUES($1,$2,$3) ON CONFLICT(user_id,cle) DO UPDATE SET note=$3`,
        [req.user.id, cle, String(req.body.note || '').slice(0, 500)]);
      res.json({ ok: true });
    }));

    // Python et SQL s'exécutent dans le navigateur : il signale ici l'erreur qui a arrêté le code.
    app.post('/api/memoire/execution/:day', jourOuvert(async (req, res, d) => {
      const message = String(req.body.message || '').trim().slice(0, 600);
      if (!message || !['python', 'sql'].includes(d.lang)) return res.json({ ok: false });
      const titre = 'Ton code s’arrête sur une erreur : ' + message.split('\n').at(-1);
      await echec(req.user.id, 'jour-' + d.day, d.lang, [{ ok: false, titre, detail: message }]);
      res.json({ ok: true });
    }));
  }

  return { echec, quizRate, bilan: bilanSur, aReviser, noterRapport, resume, rappels, routes };
};
