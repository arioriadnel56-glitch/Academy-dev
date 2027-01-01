// Missions VS Code : l'élève dépose son dossier, le serveur vérifie les fichiers attendus.
const missions = require('../data/missions');

function verifier(mission, fichiers) {
  return mission.attendus.map(([nom, motif]) => {
    const texte = fichiers[nom];
    return { texte: `${nom} contient ce qui est demandé`, ok: typeof texte === 'string' && new RegExp(motif, 'i').test(texte) };
  });
}

function routes(app, { q, bad, auth }) {
  app.get('/api/missions', auth(async (req, res) => {
    const [{ max }] = await q('SELECT coalesce(max(day),0)::int max FROM progress WHERE user_id=$1', [req.user.id]);
    const faites = (await q('SELECT jour FROM missions WHERE user_id=$1', [req.user.id])).map(r => r.jour);
    res.json(missions.map(m => {
      const ouverte = req.user.is_admin || max >= m.jour;
      return { jour: m.jour, titre: m.titre, geste: m.geste, ouverte, faite: faites.includes(m.jour),
        consignes: ouverte ? m.consignes : [], fichiers: ouverte ? [...new Set(m.attendus.map(a => a[0]))] : [] };
    }));
  }));

  app.post('/api/missions/:jour', auth(async (req, res) => {
    const m = missions.find(x => String(x.jour) === req.params.jour);
    if (!m) return bad(res, 'Mission inconnue.', 404);
    const [{ max }] = await q('SELECT coalesce(max(day),0)::int max FROM progress WHERE user_id=$1', [req.user.id]);
    if (!req.user.is_admin && max < m.jour) return bad(res, `Cette mission s’ouvre après le jour ${m.jour}.`, 403);
    const depot = Object.entries(req.body.fichiers || {}).filter(([n, t]) => typeof t === 'string' && n.length < 120);
    if (!depot.length || depot.length > 30 || JSON.stringify(depot).length > 80000) return bad(res, 'Dépose le dossier de la mission (30 petits fichiers au plus).');
    const fichiers = Object.fromEntries(depot);
    const criteres = verifier(m, fichiers);
    const ok = criteres.every(c => c.ok);
    if (ok) await q('INSERT INTO missions(user_id,jour,contenu) VALUES($1,$2,$3) ON CONFLICT(user_id,jour) DO UPDATE SET contenu=$3, fait_le=now()', [req.user.id, m.jour, JSON.stringify(fichiers)]);
    res.json({ ok, criteres });
  }));
}

module.exports = { routes, verifier, missions };
