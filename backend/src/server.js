const { verifier } = require('./verifier');

/**
 * Vérifie automatiquement un projet soumis par un élève
 * (carte-membre, portfolio ou application).
 */
async function verifierProjet({ slug, code, depart = '', checks = [], nom = '' }) {
  const texte = String(code || '');
  const criteres = [];

  // 1. Vérification de base : le code ne doit pas être vide ni identique au départ
  if (!texte.trim() || texte.replace(/\s+/g, '') === String(depart || '').replace(/\s+/g, '')) {
    return {
      ok: false,
      criteres: [
        {
          titre: 'Ton projet contient du code personnel',
          ok: false,
          conseil: 'Modifie le code de départ avant de soumettre ton projet.',
        },
      ],
    };
  }

  // 2. Exécute le vérificateur standard sur les critères fournis
  if (Array.isArray(checks) && checks.length > 0) {
    const rapport = await verifier({
      code: texte,
      depart,
      checks,
      lang: 'html',
    });

    if (rapport && Array.isArray(rapport.criteres)) {
      criteres.push(...rapport.criteres);
    }
  } else {
    // Fallback si aucun critère spécifique n'est défini pour ce slug
    const aStructureHtml = /<html|<body|<main|<section|<div/i.test(texte);
    criteres.push({
      titre: 'Structure HTML de base présente',
      ok: aStructureHtml,
      ...(!aStructureHtml && {
        conseil: 'Ajoute une structure HTML valide (balises html, body, section ou div).',
      }),
    });
  }

  // 3. Vérification spécifique pour la carte de membre : présence du nom (optionnel mais utile)
  if (slug === 'carte-membre' && nom) {
    const prenom = nom.trim().split(/\s+/)[0];
    const contientNom = prenom && texte.toLowerCase().includes(prenom.toLowerCase());
    criteres.push({
      titre: `Ton prénom ou nom apparaît sur la carte`,
      ok: Boolean(contientNom),
      ...(!contientNom && {
        conseil: `Pense à afficher ton nom (« ${prenom} ») sur ta carte de membre.`,
      }),
    });
  }

  const ok = criteres.length > 0 && criteres.every((c) => c.ok);
  return { ok, criteres };
}

module.exports = { verifierProjet };
