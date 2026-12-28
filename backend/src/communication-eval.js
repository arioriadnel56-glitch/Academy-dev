// Évaluateur pédagogique local pour le module Developer Communication.
// Aucune API IA externe/payante n'est utilisée : l'analyse repose sur la compréhension
// conceptuelle (groupes de notions, structure explicative, détection de confusions,
// anti-bourrage de mots-clés et suggestions de vocabulaire professionnel).

const normalize = text => String(text || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replace(/[’']/g, ' ');

const STOP_WORDS = new Set([
  'le','la','les','un','une','des','de','du','d','et','ou','est','sont','pour','par',
  'dans','sur','avec','sans','qui','que','quoi','dont','ce','cet','cette','ces','il',
  'elle','on','nous','vous','ils','elles','au','aux','en','a','plus','moins','tres',
  'pas','ne','se','sa','son','ses','mon','ma','mes','ton','ta','tes','leur','leurs',
  'comme','mais','donc','car','ni','or','si','quand','lorsque','puis','tout','tous',
  'etre','avoir','faire','peut','permet','cest','dunc','dun','une','parce','que'
]);

const CONNECTORS = [
  'parce que','car','donc','ainsi','par exemple','notamment','afin de','pour que',
  'ensuite','puis','alors','cependant','tandis que','alors que','en revanche',
  'contrairement','ce qui permet','ce qui entraine','en effet','d abord','enfin',
  'grace a','si bien que','lorsque','quand','tout d abord','par consequent',
  'au contraire','en resume','concretement'
];

const EXAMPLE_MARKERS = [
  'par exemple','comme ','notamment','imaginons','cas concret','dans un site',
  'dans une app','dans une application','utilisateur','formulaire','bouton',
  'page','reservation','panier','compte','connexion','message d erreur','ligne '
];

const VAGUE_PATTERNS = [
  { re: /\b(truc|machin|bidule|chose vague)\b/g, msg: 'Évite les termes vagues (« truc », « machin ») : nomme le composant, la donnée ou l’action précise.' },
  { re: /\b(ca marche|ca bugue?|ca plante)\b/g, msg: 'Remplace « ça marche / ça plante » par ce qui se passe concrètement (réponse HTTP 200, exception levée, rendu bloqué, etc.).' },
  { re: /\b(envoyer des trucs|recuperer des infos|des donnees quelconques)\b/g, msg: 'Précise le format et le rôle des données (ex. payload JSON, paramètres de requête, ressources utilisateur).' },
  { re: /\b(faire du securise|rendre securise|c est plus propre)\b/g, msg: 'Explique le mécanisme concret (ex. validation serveur, hachage bcrypt, séparation des responsabilités) plutôt que « plus propre » ou « sécurisé ».' },
  { re: /\b(le serveur gere tout|la machine comprend)\b/g, msg: 'Détaille quel composant fait quoi (route, middleware, contrôleur, requête SQL, navigateur).' },
];

const countMatches = (norm, list) => list.filter(item => norm.includes(normalize(item)));

function splitSentences(text) {
  return String(text || '')
    .split(/[.!?\n]+/)
    .map(s => s.trim())
    .filter(s => s.length >= 12);
}

function detectJargonStuffing(raw, norm, knownTerms) {
  const words = norm.split(/[^a-z0-9]+/).filter(w => w.length > 1);
  if (!words.length) return { stuffed: false, ratio: 0 };
  const sentences = splitSentences(raw);
  const commaCount = (raw.match(/[,;•\-\/]/g) || []).length;
  const termHits = knownTerms.filter(t => t.length >= 3 && norm.includes(normalize(t))).length;
  const connectorHits = countMatches(norm, CONNECTORS).length;
  const contentWords = words.filter(w => !STOP_WORDS.has(w));
  const avgWordsPerSentence = sentences.length ? words.length / sentences.length : words.length;
  const listLike = commaCount >= 4 && connectorHits === 0 && sentences.length <= 2;
  const highJargonNoExplanation = termHits >= 4 && connectorHits === 0 && words.length < 45;
  const tooShortForJargon = termHits >= 3 && contentWords.length <= termHits * 2.2;
  const stuffed = listLike || highJargonNoExplanation || (tooShortForJargon && connectorHits === 0 && avgWordsPerSentence < 6);
  return {
    stuffed,
    termHits,
    connectorHits,
    commaCount,
    wordCount: words.length,
    sentenceCount: sentences.length,
  };
}

function evaluateCommunicationResponse(exercise, rawText, extraTerms = []) {
  const text = String(rawText || '').trim();
  const norm = normalize(text);
  const words = norm.split(/[^a-z0-9]+/).filter(w => w.length > 1);
  const sentences = splitSentences(text);

  if (words.length < 8) {
    return {
      mode: 'analyse-pedagogique-locale',
      score: 10,
      accuracy_score: 0,
      clarity_score: 10,
      precision_score: 15,
      passed: false,
      verdict: 'Réponse trop courte pour évaluer ta compréhension réelle.',
      covered_concepts: [],
      missing_concepts: (exercise.concepts || []).map(c => c.label),
      misused_terms: [],
      suggestions: ['Développe ton explication en 3 à 6 phrases claires : ce que c’est, à quoi ça sert, comment ça fonctionne, puis un exemple concret.'],
      improved_vocab: exercise.recommended_vocab || [],
      follow_up_prompt: exercise.reformulation_prompt || 'Reformule ton idée comme si tu l’expliquais à un coéquipier qui découvre le projet.',
      meta: { word_count: words.length, sentence_count: sentences.length, jargon_warning: false },
    };
  }

  // 1. Couverture conceptuelle (groupes d'idées, pas de simples mots-clés isolés)
  const concepts = Array.isArray(exercise.concepts) ? exercise.concepts : [];
  const covered = [];
  const missing = [];
  for (const c of concepts) {
    const patterns = Array.isArray(c.patterns) ? c.patterns : [];
    const hit = patterns.some(p => {
      if (p.includes(' ')) return norm.includes(normalize(p));
      return new RegExp(`\\b${normalize(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(norm);
    });
    if (hit) covered.push(c.label);
    else missing.push({ label: c.label, hint: c.hint || '' });
  }
  const conceptRatio = concepts.length ? covered.length / concepts.length : 1;

  // 2. Détection de termes mal employés / confusions fréquentes
  const misused = [];
  for (const rule of (exercise.misconceptions || [])) {
    try {
      const re = new RegExp(rule.pattern, 'i');
      if (re.test(norm) || re.test(text.toLowerCase())) {
        misused.push({ issue: rule.issue, fix: rule.fix });
      }
    } catch { /* ignore regex invalide */ }
  }

  // 3. Détection de bourrage de jargon (ne jamais récompenser une liste de mots techniques)
  const allTerms = [...new Set([...(exercise.recommended_vocab || []).map(v => v.term || v), ...extraTerms])];
  const jargon = detectJargonStuffing(text, norm, allTerms);

  // 4. Clarté, structure et présence d'exemples concrets
  const connectorHits = countMatches(norm, CONNECTORS).length;
  const exampleHits = countMatches(norm, EXAMPLE_MARKERS).length;
  const minWords = exercise.min_words || 30;
  const lengthScore = words.length >= minWords ? 1 : words.length / minWords;

  let clarity = Math.round(
    (Math.min(1, lengthScore) * 35) +
    (Math.min(1, sentences.length / 3) * 25) +
    (Math.min(1, connectorHits / 2) * 25) +
    (exampleHits > 0 ? 15 : 0)
  );
  if (jargon.stuffed) clarity = Math.min(clarity, 38);

  // 5. Précision du vocabulaire (détecter les tournures vagues)
  const vagueHits = [];
  for (const vp of VAGUE_PATTERNS) {
    if (vp.re.test(norm)) vagueHits.push(vp.msg);
    vp.re.lastIndex = 0;
  }
  const recommendedVocab = (exercise.recommended_vocab || []).map(item => {
    if (typeof item === 'string') return { term: item, used: norm.includes(normalize(item)), why: '' };
    return { term: item.term, why: item.why || '', used: norm.includes(normalize(item.term)) };
  });
  const vocabUsedRatio = recommendedVocab.length
    ? recommendedVocab.filter(v => v.used).length / recommendedVocab.length
    : 0.5;

  let precision = Math.round(
    (conceptRatio * 50) +
    (vocabUsedRatio * 30) +
    20 -
    (vagueHits.length * 14) -
    (misused.length * 18)
  );
  if (jargon.stuffed) precision = Math.min(precision, 42);
  precision = Math.max(0, Math.min(100, precision));

  // 6. Exactitude conceptuelle
  let accuracy = Math.round(conceptRatio * 100 - misused.length * 22);
  if (jargon.stuffed) accuracy = Math.min(accuracy, 45);
  accuracy = Math.max(0, Math.min(100, accuracy));

  // Score global pondéré : la compréhension (accuracy) et la clarté priment sur le jargon !
  const score = Math.max(0, Math.min(100, Math.round(accuracy * 0.5 + clarity * 0.3 + precision * 0.2)));
  const passed = score >= 70 && accuracy >= 60 && misused.length === 0 && !jargon.stuffed;

  // 7. Construction des conseils ciblés
  const suggestions = [];
  if (jargon.stuffed) {
    suggestions.push('Attention à l’accumulation de termes techniques sans explication : relie chaque concept avec des phrases complètes et des connecteurs logiques (parce que, donc, ce qui permet, par exemple).');
  }
  for (const m of missing) {
    suggestions.push(`Notion à intégrer : ${m.label}${m.hint ? ` — ${m.hint}` : ''}`);
  }
  for (const v of vagueHits) {
    suggestions.push(v);
  }
  if (exampleHits === 0) {
    suggestions.push('Ajoute un exemple concret (ex. scénario utilisateur, nom de champ, message d’erreur ou extrait de requête) pour ancrer ton explication.');
  }
  if (connectorHits < 1) {
    suggestions.push('Structure davantage ton raisonnement avec des articulations logiques : « d’abord », « ensuite », « parce que », « ce qui permet de », « en revanche ».');
  }

  let verdict;
  if (passed && score >= 88) {
    verdict = 'Explication solide, claire et techniquement exacte.';
  } else if (passed) {
    verdict = 'Bonne maîtrise globale : quelques précisions de vocabulaire la rendront encore plus professionnelle.';
  } else if (jargon.stuffed) {
    verdict = 'Trop de mots-clés sans explication claire : réécris avec tes propres mots et des phrases structurées.';
  } else if (misused.length) {
    verdict = 'Une confusion conceptuelle a été repérée : corrige le point signalé puis reformule.';
  } else {
    verdict = 'Compréhension encore partielle : complète les concepts manquants et reformule pour valider.';
  }

  const unusedVocab = recommendedVocab.filter(v => !v.used).slice(0, 4);
  const followUp = passed
    ? (exercise.stretch_prompt || 'Pour aller plus loin : résume maintenant cette explication en une seule phrase claire pour un client non technique.')
    : (exercise.reformulation_prompt || 'Reformule ta réponse en corrigeant les points signalés, sans lister de mots-clés isolés.');

  return {
    mode: 'analyse-pedagogique-locale',
    score,
    accuracy_score: accuracy,
    clarity_score: clarity,
    precision_score: precision,
    passed,
    verdict,
    covered_concepts: covered,
    missing_concepts: missing.map(m => m.label),
    misused_terms: misused,
    suggestions: suggestions.slice(0, 6),
    improved_vocab: unusedVocab.length ? unusedVocab : recommendedVocab.slice(0, 3),
    follow_up_prompt: followUp,
    meta: {
      word_count: words.length,
      sentence_count: sentences.length,
      connector_count: connectorHits,
      example_detected: exampleHits > 0,
      jargon_warning: jargon.stuffed,
    },
  };
}

module.exports = { evaluateCommunicationResponse, normalize };
