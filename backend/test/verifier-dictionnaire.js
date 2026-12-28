// Vérification complète du Developer Dictionary, de la révision espacée,
// de la validation admin, de l'évaluateur de communication technique
// et de la non-régression des règles CMA (séparation du compteur 2 h).

const assert = require('assert/strict');
const fs = require('fs');
const path = require('path');

const { CATEGORIES, PATHS, TERMS } = require('../data/dictionnaire');
const { COMMUNICATION_TYPES, COMMUNICATION_EXERCISES } = require('../data/communication');
const { computeNextReview, validateTermPayload, LEVELS } = require('../src/vocabulaire');
const { evaluateCommunicationResponse } = require('../src/communication-eval');

// 1. Intégrité des 15 catégories obligatoires (dont Verbes, Acronymes & Frameworks)
assert.equal(CATEGORIES.length, 15, 'Les 15 catégories doivent être présentes.');
const catSlugs = new Set(CATEGORIES.map(c => c.slug));
assert.equal(catSlugs.size, 15, 'Les slugs de catégories doivent être uniques.');

// 2. Intégrité de toutes les fiches A–J
const termSlugs = new Set();
const levelCounts = { debutant: 0, intermediaire: 0, avance: 0, professionnel: 0 };
for (const t of TERMS) {
  assert.ok(t.slug && !termSlugs.has(t.slug), `Slug dupliqué ou vide : ${t.slug}`);
  termSlugs.add(t.slug);
  assert.ok(catSlugs.has(t.category_slug), `Catégorie inconnue pour ${t.slug} : ${t.category_slug}`);
  assert.ok(LEVELS.includes(t.level), `Niveau invalide pour ${t.slug}`);
  levelCounts[t.level]++;
  assert.ok(t.term && t.translation_fr, `Terme ou traduction manquant : ${t.slug}`);
  assert.ok(t.definition && t.definition.length >= 20, `Définition trop courte : ${t.slug}`);
  assert.ok(t.deep_explanation && t.deep_explanation.length >= 40, `Explication approfondie trop courte : ${t.slug}`);
  assert.ok(Array.isArray(t.use_cases) && t.use_cases.length >= 2, `Cas d’utilisation insuffisants : ${t.slug}`);
  assert.ok(typeof t.code_example === 'string' && t.code_example.length > 0, `Exemple pratique manquant : ${t.slug}`);
  assert.ok(Array.isArray(t.technologies) && t.technologies.length >= 1, `Technologies manquantes : ${t.slug}`);
  assert.ok(t.quiz_question && Array.isArray(t.quiz_choices) && t.quiz_choices.length >= 3, `Quiz incomplet : ${t.slug}`);
  assert.ok(Number.isInteger(t.quiz_correct) && t.quiz_correct >= 0 && t.quiz_correct < t.quiz_choices.length, `Bonne réponse invalide : ${t.slug}`);
  assert.ok(t.quiz_explanation && t.quiz_explanation.length >= 10, `Explication du quiz manquante : ${t.slug}`);
  for (const d of (t.lesson_days || [])) {
    assert.ok(Number.isInteger(d) && d >= 1 && d <= 90, `Jour invalide dans ${t.slug}: ${d}`);
  }
}
// Liens entre notions associés et parcours
for (const t of TERMS) {
  for (const rel of (t.related_slugs || [])) {
    assert.ok(termSlugs.has(rel), `Terme associé introuvable dans ${t.slug} : ${rel}`);
  }
}
for (const p of PATHS) {
  assert.ok(p.term_slugs.length >= 5, `Parcours trop court : ${p.slug}`);
  for (const s of p.term_slugs) {
    assert.ok(termSlugs.has(s), `Terme introuvable dans le parcours ${p.slug} : ${s}`);
  }
}
assert.ok(termSlugs.has('date-picker'), 'La fiche exemplaire Date Picker doit exister.');
assert.ok(termSlugs.has('django'), 'La fiche Django doit exister.');
assert.ok(termSlugs.has('framework-vs-library'), 'La fiche Framework vs Library doit exister.');
assert.ok(termSlugs.has('parse') && termSlugs.has('serialize') && termSlugs.has('rebase') && termSlugs.has('scaffold'), 'Les verbes techniques essentiels doivent exister.');
assert.ok(termSlugs.has('cors') && termSlugs.has('csrf') && termSlugs.has('mvc') && termSlugs.has('mvt') && termSlugs.has('solid'), 'Les acronymes tech essentiels doivent exister.');
for (const l of LEVELS) {
  assert.ok(levelCounts[l] >= 5, `Niveau ${l} insuffisamment peuplé (${levelCounts[l]}).`);
}
// Vérifie la validité des tracks de chaque fiche
const { TRACKS } = require('../src/vocabulaire');
for (const t of TERMS) {
  for (const tr of (t.tracks || [])) {
    assert.ok(TRACKS.includes(tr), `Track invalide dans ${t.slug} : ${tr}`);
  }
}

// 3. Intégrité des 8 types de communication technique
const usedTypes = new Set(COMMUNICATION_EXERCISES.map(e => e.type));
for (const k of Object.keys(COMMUNICATION_TYPES)) {
  assert.ok(usedTypes.has(k), `Type de communication non couvert : ${k}`);
}
for (const ex of COMMUNICATION_EXERCISES) {
  for (const s of ex.linked_terms) {
    assert.ok(termSlugs.has(s), `Terme lié invalide dans ${ex.slug} : ${s}`);
  }
}

// 4. Révision espacée (SM-2 adapté)
const t0 = new Date('2026-01-01T10:00:00Z');
const pass1 = computeNextReview(null, true, t0);
assert.equal(pass1.status, 'maitrise');
assert.equal(pass1.interval_days, 3);
assert.equal(pass1.repetitions, 1);

const fail1 = computeNextReview(pass1, false, t0);
assert.equal(fail1.status, 'en_cours', 'Une erreur doit retirer le statut maitrise.');
assert.equal(fail1.repetitions, 0);
assert.equal(fail1.interval_days, 0, 'Une erreur doit ramener la notion immédiatement en révision.');

const recover1 = computeNextReview(fail1, true, t0);
assert.equal(recover1.status, 'en_cours', 'Après un échec, une seule réussite ne suffit pas encore à re-valider maitrise.');
const recover2 = computeNextReview(recover1, true, t0);
assert.equal(recover2.status, 'maitrise', 'Deux réussites consécutives après un échec rétablissent la maîtrise.');
assert.ok(recover2.interval_days > recover1.interval_days, 'L’intervalle doit croître après réussite.');

// 5. Validation de payload administrateur
assert.ok(validateTermPayload({ term: 'X' }).error, 'Doit refuser une fiche incomplète.');
assert.ok(validateTermPayload({
  term: 'Test', translation_fr: 'Test FR', level: 'expert_inconnu',
  definition: 'Une définition assez longue.', deep_explanation: 'Une explication suffisamment longue.',
}).error, 'Doit refuser un niveau inconnu.');
const valid = validateTermPayload({
  term: 'GraphQL', translation_fr: 'Langage de requête API', level: 'avance',
  category_slug: 'api-integrations', status: 'review',
  definition: 'Langage de requête permettant au client de demander exactement les champs voulus.',
  deep_explanation: 'GraphQL expose un schéma typé unique et évite le sur-chargement (over-fetching) des réponses REST.',
  use_cases: 'Agrégation mobile\nRequêtes complexes',
  technologies: 'Apollo, Relay',
  lesson_days: '64, 65, 99',
  quiz_question: 'Quel problème réduit GraphQL ?',
  quiz_choices: 'Over-fetching\nContraste CSS\nTaille des PNG',
  quiz_correct: 0,
  quiz_explanation: 'Le client sélectionne précisément les champs demandés.',
});
assert.ok(valid.data, 'Un payload valide doit être accepté.');
assert.deepEqual(valid.data.lesson_days, [64, 65], 'Les jours hors 1..90 doivent être ignorés.');

// 6. Évaluateur de communication technique
const apiEx = COMMUNICATION_EXERCISES.find(e => e.slug === 'expliquer-api-rest');
const authEx = COMMUNICATION_EXERCISES.find(e => e.slug === 'expliquer-auth-vs-authz');

// 6a. Trop court -> refus
assert.equal(evaluateCommunicationResponse(apiEx, 'Une API REST est utile.').passed, false);

// 6b. Bourrage de mots-clés sans explication -> refus !
const jargonRes = evaluateCommunicationResponse(apiEx, 'API, REST, endpoint, JSON, payload, HTTP, GET, POST, DELETE, middleware, token, client, serveur, cache.');
assert.equal(jargonRes.passed, false, 'Le bourrage de jargon ne doit pas passer.');
assert.equal(jargonRes.meta.jargon_warning, true, 'L’alerte jargon doit se déclencher.');

// 6c. Confusion conceptuelle AuthN vs AuthZ -> refus !
const confusedRes = evaluateCommunicationResponse(
  authEx,
  'D’abord l’authentification donne les droits et vérifie les permissions admin de l’utilisateur avec son rôle. Ensuite l’autorisation vérifie le mot de passe pour prouver l’identité, par exemple 401.'
);
assert.equal(confusedRes.passed, false, 'Une inversion AuthN/AuthZ doit être bloquée.');
assert.ok(confusedRes.misused_terms.length >= 1, 'La confusion conceptuelle doit être signalée.');

// 6d. Bonne explication structurée avec exemple -> réussite !
const goodRes = evaluateCommunicationResponse(
  apiEx,
  'Une API REST permet à un client (comme un navigateur ou une application mobile) de communiquer avec un serveur grâce au protocole HTTP. Concrètement, le client envoie une requête HTTP GET ou POST vers un endpoint précis, par exemple /api/users, et le serveur renvoie une réponse avec un code de statut et des données structurées en JSON. Par exemple, quand un élève ouvre son dictionnaire, le frontend récupère ainsi la liste des notions sans toucher directement à la base de données.'
);
assert.equal(goodRes.passed, true, `Une bonne explication structurée doit réussir (score=${goodRes.score}).`);
assert.ok(goodRes.score >= 70);

// 7. Séparation stricte du compteur d'heures (2 h) et tables protégées
const vocabSrc = fs.readFileSync(path.join(__dirname, '../src/vocabulaire.js'), 'utf8');
for (const forbidden of ['chrono(', 'INSERT INTO seances', 'UPDATE seances', 'INSERT INTO progress', 'UPDATE progress', 'INSERT INTO etapes', 'UPDATE etapes', 'INSERT INTO certificates']) {
  assert.ok(!vocabSrc.includes(forbidden), `Violation d’isolation : ${forbidden} trouvé dans vocabulaire.js`);
}

// 8. Vérification séparation chrono sur dictionnaire.js & frameworks.js
const dicoJs = fs.readFileSync(path.join(__dirname, '../public/dictionnaire.js'), 'utf8');
assert.ok(!dicoJs.includes('chrono'), 'Le frontend dictionnaire ne doit pas manipuler chrono.');
const fwJs = fs.readFileSync(path.join(__dirname, '../public/frameworks.js'), 'utf8');
assert.ok(!fwJs.includes('chrono(') && !fwJs.includes("api('chrono"), 'Le cours Frameworks ne doit pas déclencher chrono.');
assert.ok(fwJs.includes('Django Reinhardt') && fwJs.includes('Inversion de Contrôle'), 'Le cours Frameworks doit couvrir Django et IoC.');

console.log(`Developer Dictionary vérifié : ${CATEGORIES.length} catégories, ${TERMS.length} fiches A–J, ${PATHS.length} parcours, ${COMMUNICATION_EXERCISES.length} exercices de communication.`);
console.log('Répartition par niveau :', levelCounts);
console.log('Révision espacée, validation admin, évaluateur local et isolation du compteur 2 h : tout est correct.');
