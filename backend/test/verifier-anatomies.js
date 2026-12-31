// Vérifie les anatomies : une pour chaque jour, des pièces bien repérées, et rien qui fuite sans abonnement.
const assert = require('assert');
const vm = require('vm');
const { anatomies, routes } = require('../src/anatomies');

const curriculum = require('../data/curriculum_90_days.json');
const jours = Array.isArray(curriculum.days) ? curriculum.days : curriculum;
const phases = [...new Set(jours.map(d => d.phase))];

(async () => {
  let pieces = 0;
  for (const { day } of jours) {
    const a = anatomies[day];
    assert.ok(a, `jour ${day} : pas d’anatomie`);
    assert.ok(a.intro && a.retenir, `jour ${day} : introduction ou « à retenir » manquant`);
    assert.ok(a.parties.length >= 3, `jour ${day} : trop peu de pièces`);
    // Chaque pièce garde au moins un caractère à elle : on peut la toucher et la voir dans la vue éclatée.
    a.parties.forEach((p, k) => {
      const taille = x => x.fin - x.debut;
      const aElle = [...a.code].some((c, i) => c.trim() && i >= p.debut && i < p.fin
        && !a.parties.some((x, j) => j !== k && i >= x.debut && i < x.fin && taille(x) < taille(p)));
      assert.ok(aElle, `jour ${day} : la pièce « ${p.nom} » est entièrement recouverte`);
    });
    if (a.lang === 'js') assert.doesNotThrow(() => new vm.Script(a.code), `jour ${day} : JavaScript invalide`);
    pieces += a.parties.length;
  }

  // Les routes : sans abonnement au niveau, ni le code ni les pièces ne quittent le serveur.
  const table = {};
  let ouverts = [];
  routes({ get: (chemin, f) => { table[chemin] = f; } }, {
    bad: (res, error, code = 400) => res.status(code).json({ error }),
    auth: f => f,
    days: jours,
    niveaux: phases,
    paiements: { premium: async () => ouverts, offres: async () => ({ premium: phases.map((nom, i) => ({ niveau: i + 1, nom })) }) },
  });
  const lire = async (chemin, params = {}) => {
    let corps;
    const res = { status() { return this; }, json(j) { corps = j; return this; } };
    await table[chemin]({ user: {}, params }, res);
    return corps;
  };
  const ferme = await lire('/api/anatomies/:day', { day: '1' });
  assert.ok(ferme.verrou, 'verrouillée sans abonnement');
  for (const champ of ['code', 'parties', 'intro', 'retenir']) assert.ok(!(champ in ferme), `fuite : ${champ}`);
  assert.ok(!JSON.stringify(await lire('/api/anatomies')).includes(anatomies[1].parties[0].role), 'la liste ne montre pas le contenu');

  ouverts = [1];
  assert.ok((await lire('/api/anatomies/:day', { day: '1' })).code, 'ouverte pour l’abonné');
  const autre = await lire('/api/anatomies/:day', { day: '20' });
  assert.ok(autre.verrou && !autre.code, 'l’abonnement du niveau 1 n’ouvre pas le niveau 2');

  console.log(`Anatomies : ${jours.length} jours, ${pieces} pièces repérées, accès premium respecté.`);
})().catch(e => { console.error(e); process.exit(1); });
