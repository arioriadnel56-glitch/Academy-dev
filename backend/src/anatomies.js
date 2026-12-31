// Les anatomies des cours : un exemple démonté pièce par pièce (format dans data/anatomies/FORMAT.md).
// Elles sont réservées aux abonnés premium du niveau : leur contenu ne quitte le serveur que pour eux.
const fs = require('fs');
const path = require('path');

const DOSSIER = path.join(__dirname, '../data/anatomies');

// Place d'une pièce dans le code : « texte », « début⋯fin », « texte⟨2⟩ » pour la 2e apparition.
function placer(code, motif) {
  let rang = 1;
  const m = motif.match(/^([\s\S]*)⟨(\d+)⟩$/);
  if (m) [, motif, rang] = [m[0], m[1], Number(m[2])];
  const [debut, fin] = motif.split('⋯');
  let i = -1;
  for (let k = 0; k < rang; k++) {
    i = code.indexOf(debut, i + 1);
    if (i < 0) throw new Error(`« ${debut} » introuvable`);
  }
  if (fin === undefined) return [i, i + debut.length];
  const j = code.indexOf(fin, i + debut.length);
  if (j < 0) throw new Error(`« ${fin} » introuvable après « ${debut} »`);
  return [i, j + fin.length];
}

function lireFichier(texte, anatomies = {}) {
  let a = null, dansCode = false, code = [];
  const finir = () => {
    if (!a) return;
    if (!a.code || !a.parties.length) throw new Error(`Anatomie du jour ${a.day} : code ou pièces manquants`);
    anatomies[a.day] = a;
  };
  for (const ligne of texte.replace(/\r/g, '').split('\n')) {
    if (ligne.startsWith('~~~')) {
      if (dansCode) a.code = code.join('\n');
      else { a.lang = ligne.slice(3).trim() || 'texte'; code = []; }
      dansCode = !dansCode;
    } else if (dansCode) code.push(ligne);
    else if (ligne.startsWith('# Jour ')) {
      finir();
      const [jour, titre] = ligne.slice(7).split(' :: ');
      a = { day: Number(jour), titre, intro: '', retenir: '', parties: [] };
    } else if (!a || !ligne.trim()) continue;
    else if (ligne.startsWith('> ')) a.retenir = ligne.slice(2).trim();
    else if (ligne.startsWith('- ')) {
      const [motif, nom, role, piege] = ligne.slice(2).split(' :: ');
      if (!role) throw new Error(`Anatomie du jour ${a.day} : pièce incomplète « ${ligne} »`);
      try {
        const [debut, fin] = placer(a.code, motif.replace(/^`/, '').replace(/`$/, ''));
        a.parties.push({ debut, fin, nom, role, piege: piege || '' });
      } catch (e) { throw new Error(`Anatomie du jour ${a.day}, pièce « ${nom} » : ${e.message}`); }
    } else a.intro += (a.intro ? ' ' : '') + ligne.trim();
  }
  finir();
  return anatomies;
}

function charger() {
  const anatomies = {};
  for (const f of fs.readdirSync(DOSSIER).filter(f => /^niveau-\d+\.md$/.test(f)).sort()) {
    lireFichier(fs.readFileSync(path.join(DOSSIER, f), 'utf8'), anatomies);
  }
  return anatomies;
}

const anatomies = charger();

function routes(app, { bad, auth, days, niveaux, paiements }) {
  const niveauDe = d => niveaux.indexOf(d.phase) + 1;

  app.get('/api/anatomies', auth(async (req, res) => {
    const ouverts = await paiements.premium(req.user);
    const offres = await paiements.offres();
    res.json({
      niveaux: offres.premium.map(o => ({
        ...o,
        ouvert: ouverts.includes(o.niveau),
        jours: days.filter(d => niveauDe(d) === o.niveau && anatomies[d.day])
          .map(d => ({ day: d.day, titre: anatomies[d.day].titre, lecon: d.title, pieces: anatomies[d.day].parties.length })),
      })),
    });
  }));

  app.get('/api/anatomies/:day', auth(async (req, res) => {
    const d = days.find(x => x.day === Number(req.params.day));
    const a = d && anatomies[d.day];
    if (!a) return bad(res, 'Pas d’anatomie pour ce jour.', 404);
    const niveau = niveauDe(d);
    const offre = (await paiements.offres()).premium[niveau - 1];
    const entete = { day: a.day, titre: a.titre, lecon: d.title, niveau, nomNiveau: d.phase, pieces: a.parties.length };
    if (!(await paiements.premium(req.user)).includes(niveau)) return res.json({ ...entete, verrou: true, offre });
    res.json({ ...entete, intro: a.intro, lang: a.lang, code: a.code, parties: a.parties, retenir: a.retenir });
  }));
}

module.exports = { anatomies, lireFichier, placer, routes };
