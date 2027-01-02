// Liens de paiement SasPay collés par l'administrateur : un pour l'inscription, un pour le premium.
// Seul le webhook signé ouvre un accès. Un paiement non reconnu reste listé pour l'équipe.
const crypto = require('crypto');

// Toutes les valeurs du message, quel que soit son emballage : [chemin, valeur].
const aPlat = (objet, chemin = '') => objet && typeof objet === 'object'
  ? Object.entries(objet).flatMap(([k, v]) => aPlat(v, chemin ? chemin + '.' + k : k))
  : [[chemin.toLowerCase(), objet]];

function lirePaiement(corps) {
  const champs = aPlat(corps);
  const donnees = corps?.data || corps?.transaction || corps || {};
  const emails = champs.filter(([k, v]) => k.includes('email') && !k.includes('merchant') && typeof v === 'string').map(([, v]) => v.trim().toLowerCase());
  const montant = Number(donnees.amount ?? champs.find(([k]) => k.endsWith('.amount') || k === 'amount')?.[1]);
  const id = donnees.id || donnees.reference || crypto.createHash('sha256').update(JSON.stringify(donnees)).digest('hex').slice(0, 32);
  return { ref: 'saspay:' + id, emails, montant };
}

async function recevoir({ q, reglages }, corps) {
  const p = lirePaiement(corps);
  const offre = reglages.prixInscription && p.montant === reglages.prixInscription ? 'inscription'
    : reglages.prixPremium && p.montant === reglages.prixPremium ? 'premium' : null;
  let membre = null;
  for (const email of p.emails) {
    [membre] = await q('SELECT id,email FROM users WHERE email=$1', [email]);
    if (membre) break;
  }
  const email = membre?.email || p.emails[0] || '';
  // Un même paiement reçu deux fois ne compte qu'une fois.
  const nouveau = await q(`INSERT INTO ventes(ref,email,email_achat,offre,plan_nom,source) VALUES($1,$2,$2,$3,$4,'saspay')
    ON CONFLICT(ref) DO NOTHING RETURNING ref`, [p.ref, email, offre, Number.isFinite(p.montant) ? p.montant + ' FCFA' : null]);
  if (nouveau.length && membre && offre === 'premium') {
    await q(`UPDATE users SET premium_demande=NULL,
      premium_fin=CASE WHEN premium AND premium_fin IS NULL THEN NULL ELSE greatest(coalesce(premium_fin,now()),now()) + make_interval(days => $2::int) END,
      premium=true WHERE id=$1`, [membre.id, reglages.joursPremium || 30]);
  }
  return { offre, reconnu: !!(membre && offre) };
}

module.exports = { lirePaiement, recevoir };
