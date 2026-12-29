// Backend du Developer Dictionary, suivi individuel avec révision espacée,
// communication technique et gestion administrateur.
// Ne touche JAMAIS aux tables progress, etapes, seances (compteur 2 h) ni certificates.

const { CATEGORIES, PATHS, TERMS } = require('../data/dictionnaire');
const { COMMUNICATION_TYPES, COMMUNICATION_EXERCISES } = require('../data/communication');
const { evaluateCommunicationResponse } = require('./communication-eval');

const LEVELS = ['debutant', 'intermediaire', 'avance', 'professionnel'];
const LEVEL_LABELS = {
  debutant: 'Débutant',
  intermediaire: 'Intermédiaire',
  avance: 'Avancé',
  professionnel: 'Professionnel',
};
const TRACKS = ['frontend', 'backend', 'fullstack', 'ai', 'data', 'devops'];
const TRACK_LABELS = {
  frontend: 'Frontend',
  backend: 'Backend',
  fullstack: 'Full Stack',
  ai: 'IA & ML',
  data: 'Data & SQL',
  devops: 'DevOps & Cloud',
};
const TERM_STATUSES = ['draft', 'review', 'published', 'archived'];

const slugify = s => String(s || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/\p{M}/gu, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 80);

const toStringList = v => {
  if (Array.isArray(v)) return v.map(x => String(x || '').trim()).filter(Boolean);
  if (typeof v === 'string') return v.split(/[\n,;]+/).map(x => x.trim()).filter(Boolean);
  return [];
};

const toIntList = v => {
  if (Array.isArray(v)) return [...new Set(v.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 90))].sort((a, b) => a - b);
  if (typeof v === 'string') return [...new Set(v.split(/[\s,;]+/).map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 90))].sort((a, b) => a - b);
  return [];
};

// Algorithme de révision espacée inspiré de SM-2.
// Une erreur ramène la notion très vite (1 jour) et retire la maîtrise si nécessaire.
// Une réussite allonge progressivement l'intervalle (1 -> 3 -> 7 -> 14 -> 30+ jours).
function computeNextReview(prev, passed, now = new Date()) {
  const easePrev = Number(prev?.ease || 2.5);
  const repsPrev = Number(prev?.repetitions || 0);
  const intPrev = Number(prev?.interval_days || 0);
  const attemptsPrev = Number(prev?.attempts || 0);
  const correctPrev = Number(prev?.correct_attempts || 0);
  const hadFailure = attemptsPrev > correctPrev;

  let ease = easePrev;
  let repetitions = repsPrev;
  let intervalDays = intPrev;
  let status = 'en_cours';
  let masteredAt = prev?.mastered_at || null;

  if (passed) {
    repetitions += 1;
    ease = Math.min(3.0, Math.max(1.3, Number((easePrev + 0.1).toFixed(2))));
    if (repetitions === 1) intervalDays = hadFailure ? 1 : 3;
    else if (repetitions === 2) intervalDays = hadFailure ? 3 : 7;
    else if (repetitions === 3) intervalDays = 14;
    else intervalDays = Math.min(90, Math.round(intPrev * ease));

    // Maîtrise : preuve validée ! Si l'élève s'est déjà trompé avant,
    // il faut 2 réussites consécutives pour retrouver le statut "maitrise".
    if (!hadFailure || repetitions >= 2) {
      status = 'maitrise';
      masteredAt = masteredAt || now.toISOString();
    } else {
      status = 'en_cours';
    }
  } else {
    repetitions = 0;
    ease = Math.max(1.3, Number((easePrev - 0.2).toFixed(2)));
    intervalDays = 0; // Revient immédiatement dans la file de révision !
    status = 'en_cours';
  }

  const nextReviewAt = new Date(now.getTime() + (passed ? intervalDays * 86400000 : 10 * 60000));
  return {
    attempts: attemptsPrev + 1,
    correct_attempts: correctPrev + (passed ? 1 : 0),
    ease,
    interval_days: intervalDays,
    repetitions,
    status,
    next_review_at: nextReviewAt.toISOString(),
    mastered_at: status === 'maitrise' ? masteredAt : null,
    last_practiced_at: now.toISOString(),
  };
}

let seedPromise = null;
// Amorçage incrémental et idempotent : ajoute uniquement les nouvelles catégories,
// notions ou parcours manquants (ON CONFLICT DO NOTHING) sans jamais écraser une édition admin.
async function ensureSeeded(q) {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    const [{ n }] = await q('SELECT count(*)::int AS n FROM vocab_categories');
    if (n < CATEGORIES.length) {
      for (const c of CATEGORIES) {
        await q(
          `INSERT INTO vocab_categories(slug,name,name_fr,description,icon,sort_order)
           VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(slug) DO NOTHING`,
          [c.slug, c.name, c.name_fr, c.description, c.icon, c.sort_order]
        );
      }
    }
    const [{ tn }] = await q('SELECT count(*)::int AS tn FROM vocab_terms');
    if (tn < TERMS.length) {
      for (const t of TERMS) {
        await q(
          `INSERT INTO vocab_terms(
            slug,term,translation_fr,category_slug,level,tracks,definition,deep_explanation,
            use_cases,code_example,code_lang,technologies,related_slugs,lesson_days,aliases,
            quiz_question,quiz_choices,quiz_correct,quiz_explanation,status
          ) VALUES(
            $1,$2,$3,$4,$5,$6,$7,$8,
            $9::jsonb,$10,$11,$12::jsonb,$13::jsonb,$14,$15,
            $16,$17::jsonb,$18,$19,'published'
          ) ON CONFLICT(slug) DO NOTHING`,
          [
            t.slug, t.term, t.translation_fr, t.category_slug, t.level, t.tracks || ['fullstack'],
            t.definition, t.deep_explanation,
            JSON.stringify(t.use_cases || []), t.code_example || '', t.code_lang || 'js',
            JSON.stringify(t.technologies || []), JSON.stringify(t.related_slugs || []),
            t.lesson_days || [], t.aliases || [],
            t.quiz_question || null, t.quiz_choices ? JSON.stringify(t.quiz_choices) : null,
            Number.isInteger(t.quiz_correct) ? t.quiz_correct : null, t.quiz_explanation || null,
          ]
        );
      }
      invalidateIndexCache();
    }
    const [{ pn }] = await q('SELECT count(*)::int AS pn FROM vocab_paths');
    if (pn < PATHS.length) {
      for (const p of PATHS) {
        await q(
          `INSERT INTO vocab_paths(slug,name,description,track,term_slugs,sort_order)
           VALUES($1,$2,$3,$4,$5::jsonb,$6) ON CONFLICT(slug) DO NOTHING`,
          [p.slug, p.name, p.description, p.track, JSON.stringify(p.term_slugs || []), p.sort_order]
        );
      }
    }
  })().catch(err => {
    seedPromise = null;
    throw err;
  });
  return seedPromise;
}

// Cache serveur léger de l'index des termes publiés (invalidé à chaque écriture admin).
let indexCache = { data: null, expiresAt: 0 };
const invalidateIndexCache = () => { indexCache = { data: null, expiresAt: 0 }; };

const publicTermRow = r => {
  const { quiz_correct, ...pub } = r;
  return {
    ...pub,
    has_quiz: Boolean(r.quiz_question && Array.isArray(r.quiz_choices) && r.quiz_choices.length >= 2 && Number.isInteger(r.quiz_correct)),
  };
};

async function getStudentStats(q, uid) {
  const [counts] = await q(
    `SELECT
       count(*) FILTER (WHERE status='decouvert')::int AS decouvert,
       count(*) FILTER (WHERE status='en_cours')::int AS en_cours,
       count(*) FILTER (WHERE status='maitrise')::int AS maitrise,
       count(*) FILTER (WHERE is_favorite)::int AS favoris,
       count(*) FILTER (WHERE next_review_at IS NOT NULL AND next_review_at <= now() AND attempts > 0)::int AS a_reviser,
       count(*) FILTER (WHERE views > 0)::int AS consultes
     FROM vocab_user_progress WHERE user_id=$1`,
    [uid]
  );
  const [{ total_published }] = await q("SELECT count(*)::int AS total_published FROM vocab_terms WHERE status='published'");
  const byLevel = await q(
    `SELECT t.level,
            count(*)::int AS total,
            count(*) FILTER (WHERE p.status='maitrise')::int AS maitrise,
            count(*) FILTER (WHERE p.status='en_cours')::int AS en_cours,
            count(*) FILTER (WHERE p.status='decouvert')::int AS decouvert
     FROM vocab_terms t
     LEFT JOIN vocab_user_progress p ON p.term_slug=t.slug AND p.user_id=$1
     WHERE t.status='published'
     GROUP BY t.level`,
    [uid]
  );
  const byCategory = await q(
    `SELECT c.slug, c.name, c.name_fr,
            count(t.id)::int AS total,
            count(*) FILTER (WHERE p.status IS NOT NULL)::int AS etudies,
            count(*) FILTER (WHERE p.status='maitrise')::int AS maitrise
     FROM vocab_categories c
     LEFT JOIN vocab_terms t ON t.category_slug=c.slug AND t.status='published'
     LEFT JOIN vocab_user_progress p ON p.term_slug=t.slug AND p.user_id=$1
     GROUP BY c.slug, c.name, c.name_fr, c.sort_order
     ORDER BY c.sort_order, c.name`,
    [uid]
  );
  const [{ eval_total, eval_passed }] = await q(
    `SELECT count(*)::int AS eval_total,
            count(*) FILTER (WHERE passed)::int AS eval_passed
     FROM vocab_evaluations WHERE user_id=$1`,
    [uid]
  );
  return {
    ...counts,
    total_published,
    categories_studied: byCategory.filter(c => c.etudies > 0).length,
    by_level: LEVELS.map(l => {
      const row = byLevel.find(x => x.level === l) || { total: 0, maitrise: 0, en_cours: 0, decouvert: 0 };
      return { level: l, label: LEVEL_LABELS[l], ...row };
    }),
    by_category: byCategory,
    evaluations: {
      total: eval_total,
      passed: eval_passed,
      rate: eval_total ? Math.round((eval_passed / eval_total) * 100) : 0,
    },
  };
}

function validateTermPayload(body, isUpdate = false) {
  const term = String(body.term || '').trim().slice(0, 120);
  const translation_fr = String(body.translation_fr || '').trim().slice(0, 160);
  const category_slug = String(body.category_slug || '').trim().slice(0, 80) || null;
  const level = String(body.level || 'debutant').trim();
  const definition = String(body.definition || '').trim().slice(0, 2000);
  const deep_explanation = String(body.deep_explanation || '').trim().slice(0, 8000);
  const code_example = String(body.code_example || '').slice(0, 8000);
  const code_lang = String(body.code_lang || 'js').trim().slice(0, 24);
  const status = String(body.status || (isUpdate ? 'draft' : 'draft')).trim();

  if (term.length < 2) return { error: 'Le terme technique doit contenir au moins 2 caractères.' };
  if (translation_fr.length < 2) return { error: 'La traduction française est requise.' };
  if (!LEVELS.includes(level)) return { error: 'Niveau de difficulté invalide.' };
  if (!TERM_STATUSES.includes(status)) return { error: 'Statut de publication invalide.' };
  if (definition.length < 10) return { error: 'La définition doit contenir au moins 10 caractères.' };
  if (deep_explanation.length < 15) return { error: 'L’explication approfondie doit contenir au moins 15 caractères.' };

  const slug = slugify(body.slug || term);
  if (!slug) return { error: 'Identifiant (slug) invalide.' };

  const tracks = toStringList(body.tracks).filter(t => TRACKS.includes(t));
  const use_cases = Array.isArray(body.use_cases)
    ? body.use_cases.map(x => String(x || '').trim()).filter(Boolean)
    : String(body.use_cases || '').split('\n').map(x => x.trim()).filter(Boolean);
  const technologies = toStringList(body.technologies);
  const related_slugs = toStringList(body.related_slugs).map(slugify).filter(Boolean);
  const aliases = toStringList(body.aliases).map(x => x.toLowerCase());
  const lesson_days = toIntList(body.lesson_days);

  const quiz_question = String(body.quiz_question || '').trim().slice(0, 500) || null;
  const quiz_choices_raw = Array.isArray(body.quiz_choices)
    ? body.quiz_choices.map(x => String(x || '').trim()).filter(Boolean)
    : String(body.quiz_choices || '').split('\n').map(x => x.trim()).filter(Boolean);
  const quiz_choices = quiz_question && quiz_choices_raw.length >= 2 ? quiz_choices_raw.slice(0, 6) : null;
  const quiz_correct = quiz_choices && Number.isInteger(Number(body.quiz_correct)) && Number(body.quiz_correct) >= 0 && Number(body.quiz_correct) < quiz_choices.length
    ? Number(body.quiz_correct)
    : null;
  const quiz_explanation = String(body.quiz_explanation || '').trim().slice(0, 1000) || null;

  return {
    data: {
      slug,
      term,
      translation_fr,
      category_slug,
      level,
      tracks: tracks.length ? tracks : ['fullstack'],
      definition,
      deep_explanation,
      use_cases,
      code_example,
      code_lang,
      technologies,
      related_slugs: [...new Set(related_slugs)].filter(s => s !== slug),
      lesson_days,
      aliases,
      quiz_question: quiz_choices ? quiz_question : null,
      quiz_choices,
      quiz_correct,
      quiz_explanation,
      status,
    },
  };
}

function routes(app, { q, h, bad, auth, admin }) {
  const ready = f => auth(async (req, res) => {
    await ensureSeeded(q);
    await f(req, res);
  });
  const readyAdmin = f => admin(async (req, res) => {
    await ensureSeeded(q);
    await f(req, res);
  });

  /* ---------- MÉTADONNÉES, CATÉGORIES & PARCOURS ---------- */
  app.get('/api/vocab/meta', ready(async (req, res) => {
    const categories = await q(
      `SELECT c.slug, c.name, c.name_fr, c.description, c.icon, c.sort_order,
              count(t.id)::int AS count
       FROM vocab_categories c
       LEFT JOIN vocab_terms t ON t.category_slug = c.slug AND t.status = 'published'
       GROUP BY c.id
       ORDER BY c.sort_order, c.name`
    );
    const paths = await q('SELECT slug, name, description, track, term_slugs FROM vocab_paths ORDER BY sort_order, name');
    const recent = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.category_slug, t.level, t.created_at,
              p.status AS user_status, COALESCE(p.is_favorite, false) AS is_favorite
       FROM vocab_terms t
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE t.status = 'published'
       ORDER BY t.created_at DESC, t.id DESC
       LIMIT 6`,
      [req.user.id]
    );
    const popular = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.category_slug, t.level, t.popularity,
              p.status AS user_status, COALESCE(p.is_favorite, false) AS is_favorite
       FROM vocab_terms t
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE t.status = 'published'
       ORDER BY t.popularity DESC, t.id ASC
       LIMIT 6`,
      [req.user.id]
    );
    const stats = await getStudentStats(q, req.user.id);
    res.json({
      categories,
      levels: LEVELS.map(l => ({ id: l, label: LEVEL_LABELS[l] })),
      tracks: TRACKS.map(t => ({ id: t, label: TRACK_LABELS[t] })),
      paths,
      recent,
      popular,
      stats,
    });
  }));

  /* ---------- INDEX LÉGER POUR LE SURLIGNAGE DANS LES LEÇONS ---------- */
  app.get('/api/vocab/terms-index', ready(async (req, res) => {
    if (Date.now() >= indexCache.expiresAt || !indexCache.data) {
      const rows = await q(
        `SELECT slug, term, translation_fr, category_slug, level, aliases,
                LEFT(definition, 180) AS short_def, lesson_days
         FROM vocab_terms
         WHERE status = 'published'
         ORDER BY length(term) DESC`
      );
      indexCache = { data: rows, expiresAt: Date.now() + 60_000 };
    }
    res.json({ terms: indexCache.data });
  }));

  /* ---------- RECHERCHE & FILTRAGE ---------- */
  app.get('/api/vocab/terms', ready(async (req, res) => {
    const search = String(req.query.q || '').trim().slice(0, 100);
    const category = String(req.query.category || '').trim();
    const level = String(req.query.level || '').trim();
    const track = String(req.query.track || '').trim();
    const userStatus = String(req.query.status || '').trim();
    const favorite = req.query.favorite === '1';
    const day = Number(req.query.day || 0);
    const sort = String(req.query.sort || 'popular').trim();
    const limit = Math.min(100, Math.max(1, Math.trunc(Number(req.query.limit)) || 40));
    const offset = Math.min(100000, Math.max(0, Math.trunc(Number(req.query.offset)) || 0));

    const where = ["t.status = 'published'"];
    const params = [req.user.id];

    if (search) {
      params.push('%' + search + '%');
      const idx = params.length;
      where.push(`(t.term ILIKE $${idx} OR t.translation_fr ILIKE $${idx} OR t.definition ILIKE $${idx} OR array_to_string(t.aliases, ' ') ILIKE $${idx})`);
    }
    if (category) {
      params.push(category);
      where.push(`t.category_slug = $${params.length}`);
    }
    if (LEVELS.includes(level)) {
      params.push(level);
      where.push(`t.level = $${params.length}`);
    }
    if (TRACKS.includes(track)) {
      params.push(track);
      where.push(`$${params.length} = ANY(t.tracks)`);
    }
    if (day >= 1 && day <= 90) {
      params.push(day);
      where.push(`$${params.length} = ANY(t.lesson_days)`);
    }
    if (favorite) {
      where.push('COALESCE(p.is_favorite, false) = true');
    }
    if (['decouvert', 'en_cours', 'maitrise'].includes(userStatus)) {
      params.push(userStatus);
      where.push(`p.status = $${params.length}`);
    } else if (userStatus === 'a_reviser') {
      where.push('p.next_review_at IS NOT NULL AND p.next_review_at <= now() AND p.attempts > 0');
    }

    const orderMap = {
      alpha: 't.term ASC',
      recent: 't.created_at DESC, t.id DESC',
      popular: 't.popularity DESC, t.term ASC',
      due: 'CASE WHEN p.next_review_at IS NOT NULL AND p.next_review_at <= now() THEN 0 ELSE 1 END, p.next_review_at ASC NULLS LAST, t.term ASC',
    };
    const orderBy = Object.hasOwn(orderMap, sort) ? orderMap[sort] : orderMap.popular;
    const whereSql = where.join(' AND ');

    const [{ total }] = await q(
      `SELECT count(*)::int AS total
       FROM vocab_terms t
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE ${whereSql}`,
      params
    );

    params.push(limit, offset);
    const rows = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.category_slug, c.name AS category_name, c.name_fr AS category_name_fr,
              t.level, t.tracks, LEFT(t.definition, 220) AS definition, t.technologies, t.lesson_days,
              t.popularity, t.created_at,
              p.status AS user_status, COALESCE(p.is_favorite, false) AS is_favorite,
              p.views, p.attempts, p.correct_attempts, p.next_review_at
       FROM vocab_terms t
       LEFT JOIN vocab_categories c ON c.slug = t.category_slug
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE ${whereSql}
       ORDER BY ${orderBy}
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params
    );

    res.json({ total, limit, offset, terms: rows });
  }));

  /* ---------- FICHE TECHNIQUE COMPLÈTE (A–J) ---------- */
  app.get('/api/vocab/terms/:slug', ready(async (req, res) => {
    const slug = slugify(req.params.slug);
    const [row] = await q(
      `SELECT t.*, c.name AS category_name, c.name_fr AS category_name_fr
       FROM vocab_terms t
       LEFT JOIN vocab_categories c ON c.slug = t.category_slug
       WHERE t.slug = $1 AND t.status = 'published'`,
      [slug]
    );
    if (!row) return bad(res, 'Notion introuvable ou non publiée.', 404);

    // Consulter une définition enregistre uniquement la découverte & la vue.
    // Cela NE marque JAMAIS la notion comme "maîtrisée" et NE démarre PAS le compteur de 2 h.
    if (req.query.track !== '0') {
      await q('UPDATE vocab_terms SET popularity = popularity + 1 WHERE id = $1', [row.id]);
      await q(
        `INSERT INTO vocab_user_progress(user_id, term_slug, term_label, status, views, last_viewed_at, updated_at)
         VALUES($1, $2, $3, 'decouvert', 1, now(), now())
         ON CONFLICT(user_id, term_slug) DO UPDATE SET
           term_label = EXCLUDED.term_label,
           views = vocab_user_progress.views + 1,
           last_viewed_at = now(),
           updated_at = now()`,
        [req.user.id, row.slug, row.term]
      );
    }

    const [progress] = await q(
      `SELECT status, is_favorite, views, last_viewed_at, attempts, correct_attempts,
              ease, interval_days, repetitions, next_review_at, last_practiced_at, mastered_at
       FROM vocab_user_progress WHERE user_id = $1 AND term_slug = $2`,
      [req.user.id, row.slug]
    );

    const relatedSlugs = Array.isArray(row.related_slugs) ? row.related_slugs : [];
    const related = relatedSlugs.length
      ? await q(
          `SELECT t.slug, t.term, t.translation_fr, t.level, t.category_slug, p.status AS user_status
           FROM vocab_terms t
           LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $2
           WHERE t.status = 'published' AND t.slug = ANY($1::text[])
           ORDER BY t.term`,
          [relatedSlugs, req.user.id]
        )
      : [];

    const evaluations = await q(
      `SELECT id, source, passed, score, answer_summary, created_at
       FROM vocab_evaluations WHERE user_id = $1 AND term_slug = $2
       ORDER BY created_at DESC LIMIT 5`,
      [req.user.id, row.slug]
    );

    res.json({
      term: publicTermRow(row),
      progress: progress || { status: null, is_favorite: false, views: 0, attempts: 0, correct_attempts: 0 },
      related,
      evaluations,
    });
  }));

  /* ---------- FAVORI ---------- */
  app.post('/api/vocab/terms/:slug/favorite', ready(async (req, res) => {
    const slug = slugify(req.params.slug);
    const [term] = await q("SELECT slug, term FROM vocab_terms WHERE slug = $1 AND status = 'published'", [slug]);
    if (!term) return bad(res, 'Notion introuvable.', 404);
    const [existing] = await q('SELECT is_favorite FROM vocab_user_progress WHERE user_id=$1 AND term_slug=$2', [req.user.id, slug]);
    const next = typeof req.body.favorite === 'boolean' ? req.body.favorite : !existing?.is_favorite;
    await q(
      `INSERT INTO vocab_user_progress(user_id, term_slug, term_label, status, is_favorite, updated_at)
       VALUES($1, $2, $3, 'decouvert', $4, now())
       ON CONFLICT(user_id, term_slug) DO UPDATE SET is_favorite = $4, updated_at = now()`,
      [req.user.id, slug, term.term, next]
    );
    res.json({ is_favorite: next });
  }));

  /* ---------- STATUT MANUEL (REFUSE "maitrise" SANS ÉVALUATION) ---------- */
  app.post('/api/vocab/terms/:slug/status', ready(async (req, res) => {
    const slug = slugify(req.params.slug);
    const desired = String(req.body.status || '').trim();
    if (desired === 'maitrise') {
      return bad(res, 'La maîtrise ne peut pas être déclarée manuellement : réussis la vérification des connaissances pour valider cette notion.');
    }
    if (!['decouvert', 'en_cours'].includes(desired)) {
      return bad(res, 'Statut invalide (autorisés : decouvert, en_cours).');
    }
    const [term] = await q("SELECT slug, term FROM vocab_terms WHERE slug = $1 AND status = 'published'", [slug]);
    if (!term) return bad(res, 'Notion introuvable.', 404);
    const [existing] = await q('SELECT status FROM vocab_user_progress WHERE user_id=$1 AND term_slug=$2', [req.user.id, slug]);
    if (existing?.status === 'maitrise' && desired === 'decouvert') {
      return bad(res, 'Cette notion est déjà maîtrisée via une évaluation.');
    }
    await q(
      `INSERT INTO vocab_user_progress(user_id, term_slug, term_label, status, updated_at)
       VALUES($1, $2, $3, $4, now())
       ON CONFLICT(user_id, term_slug) DO UPDATE SET status = $4, updated_at = now()`,
      [req.user.id, slug, term.term, desired]
    );
    res.json({ status: desired });
  }));

  /* ---------- VÉRIFICATION DES CONNAISSANCES & RÉVISION ESPACÉE ---------- */
  app.post('/api/vocab/terms/:slug/quiz', ready(async (req, res) => {
    const slug = slugify(req.params.slug);
    const source = ['quiz', 'review', 'lesson'].includes(req.body.source) ? req.body.source : 'quiz';
    const [term] = await q(
      "SELECT slug, term, quiz_question, quiz_choices, quiz_correct, quiz_explanation FROM vocab_terms WHERE slug = $1 AND status = 'published'",
      [slug]
    );
    if (!term || !Array.isArray(term.quiz_choices) || !Number.isInteger(term.quiz_correct)) {
      return bad(res, 'Aucune vérification disponible pour cette notion.', 404);
    }
    const answer = Number(req.body.answer);
    if (!Number.isInteger(answer) || answer < 0 || answer >= term.quiz_choices.length) {
      return bad(res, 'Choisis une réponse valide.');
    }
    const passed = answer === term.quiz_correct;
    const score = passed ? 100 : 0;

    const [prev] = await q('SELECT * FROM vocab_user_progress WHERE user_id=$1 AND term_slug=$2', [req.user.id, slug]);
    const next = computeNextReview(prev, passed);

    await q(
      `INSERT INTO vocab_user_progress(
         user_id, term_slug, term_label, status, attempts, correct_attempts,
         ease, interval_days, repetitions, next_review_at, last_practiced_at, mastered_at, updated_at
       ) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,now())
       ON CONFLICT(user_id, term_slug) DO UPDATE SET
         term_label = EXCLUDED.term_label,
         status = $4,
         attempts = $5,
         correct_attempts = $6,
         ease = $7,
         interval_days = $8,
         repetitions = $9,
         next_review_at = $10,
         last_practiced_at = $11,
         mastered_at = $12,
         updated_at = now()`,
      [
        req.user.id, slug, term.term, next.status, next.attempts, next.correct_attempts,
        next.ease, next.interval_days, next.repetitions, next.next_review_at, next.last_practiced_at, next.mastered_at,
      ]
    );

    await q(
      `INSERT INTO vocab_evaluations(user_id, term_slug, term_label, source, passed, score, answer_summary)
       VALUES($1,$2,$3,$4,$5,$6,$7)`,
      [req.user.id, slug, term.term, source, passed, score, String(term.quiz_choices[answer]).slice(0, 200)]
    );

    res.json({
      passed,
      score,
      correct_choice: term.quiz_choices[term.quiz_correct],
      explanation: term.quiz_explanation || '',
      progress: next,
    });
  }));

  /* ---------- PROGRESSION PERSONNELLE, RÉVISIONS, HISTORIQUE & FAVORIS ---------- */
  app.get('/api/vocab/progress', ready(async (req, res) => {
    const stats = await getStudentStats(q, req.user.id);
    const due = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.level, t.category_slug,
              t.quiz_question, t.quiz_choices, t.quiz_explanation,
              p.status, p.attempts, p.correct_attempts, p.interval_days, p.next_review_at
       FROM vocab_user_progress p
       JOIN vocab_terms t ON t.slug = p.term_slug AND t.status = 'published'
       WHERE p.user_id = $1 AND p.attempts > 0 AND p.next_review_at IS NOT NULL AND p.next_review_at <= now()
       ORDER BY p.next_review_at ASC
       LIMIT 25`,
      [req.user.id]
    );
    const favorites = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.level, t.category_slug, p.status, p.last_viewed_at
       FROM vocab_user_progress p
       JOIN vocab_terms t ON t.slug = p.term_slug AND t.status = 'published'
       WHERE p.user_id = $1 AND p.is_favorite = true
       ORDER BY p.updated_at DESC LIMIT 60`,
      [req.user.id]
    );
    const history = await q(
      `SELECT p.term_slug AS slug, COALESCE(t.term, p.term_label, p.term_slug) AS term,
              COALESCE(t.translation_fr, '') AS translation_fr, COALESCE(t.level, 'debutant') AS level,
              t.status AS pub_status, p.status AS user_status, p.views, p.last_viewed_at, p.is_favorite
       FROM vocab_user_progress p
       LEFT JOIN vocab_terms t ON t.slug = p.term_slug
       WHERE p.user_id = $1 AND p.views > 0
       ORDER BY p.last_viewed_at DESC LIMIT 40`,
      [req.user.id]
    );
    const evaluations = await q(
      `SELECT term_slug, term_label, source, passed, score, answer_summary, created_at
       FROM vocab_evaluations WHERE user_id = $1
       ORDER BY created_at DESC LIMIT 30`,
      [req.user.id]
    );
    const paths = await q('SELECT slug, name, description, track, term_slugs FROM vocab_paths ORDER BY sort_order, name');
    const progressRows = await q('SELECT term_slug, status FROM vocab_user_progress WHERE user_id = $1', [req.user.id]);
    const pMap = new Map(progressRows.map(r => [r.term_slug, r.status]));
    const enrichedPaths = paths.map(p => {
      const slugs = Array.isArray(p.term_slugs) ? p.term_slugs : [];
      const mastered = slugs.filter(s => pMap.get(s) === 'maitrise').length;
      const inProgress = slugs.filter(s => pMap.get(s) === 'en_cours').length;
      const discovered = slugs.filter(s => pMap.has(s)).length;
      return { ...p, total: slugs.length, mastered, in_progress: inProgress, discovered };
    });

    res.json({ stats, due, favorites, history, evaluations, paths: enrichedPaths });
  }));

  /* ---------- RITUEL QUOTIDIEN : "NOTION DU JOUR" (HORS COMPTEUR 2 H) ---------- */
  app.get('/api/vocab/daily', ready(async (req, res) => {
    const uid = req.user.id;
    const jourSql = "(now() AT TIME ZONE 'Africa/Porto-Novo')::date";

    // Lecture SEULE de la séance pratique du jour (jamais d'INSERT/UPDATE/chrono ici).
    const [seance] = await q(
      `SELECT GREATEST(0, restant - COALESCE(EXTRACT(EPOCH FROM now() - reprise), 0))::int AS reste,
              (reprise IS NULL AND restant = 7200) AS arret
       FROM seances WHERE user_id = $1 AND jour = ${jourSql}`,
      [uid]
    );
    const practicalDone = Boolean(seance && !seance.arret && seance.reste <= 0);
    const practicalStarted = Boolean(seance && !seance.arret);

    // Date locale Bénin (YYYY-MM-DD) pour sélectionner une notion stable sur toute la journée.
    const [{ today_str, day_seed }] = await q(
      `SELECT ${jourSql}::text AS today_str,
              EXTRACT(DOY FROM ${jourSql})::int + (EXTRACT(YEAR FROM ${jourSql})::int * 366) AS day_seed`
    );

    // Activité dictionnaire du jour (distincte du compteur d'heures pratiques).
    const [todayStats] = await q(
      `SELECT count(*)::int AS evals_today,
              count(*) FILTER (WHERE passed)::int AS passed_today
       FROM vocab_evaluations
       WHERE user_id = $1 AND (created_at AT TIME ZONE 'Africa/Porto-Novo')::date = ${jourSql}`,
      [uid]
    );
    const [{ viewed_today }] = await q(
      `SELECT count(*)::int AS viewed_today
       FROM vocab_user_progress
       WHERE user_id = $1 AND last_viewed_at IS NOT NULL
         AND (last_viewed_at AT TIME ZONE 'Africa/Porto-Novo')::date = ${jourSql}`,
      [uid]
    );

    // Série de jours consécutifs avec au moins 1 évaluation validée dans le dictionnaire.
    const activeDays = await q(
      `SELECT DISTINCT (created_at AT TIME ZONE 'Africa/Porto-Novo')::date::text AS d
       FROM vocab_evaluations
       WHERE user_id = $1 AND passed = true
       ORDER BY d DESC LIMIT 60`,
      [uid]
    );
    const daySet = new Set(activeDays.map(r => r.d));
    let streak = 0;
    const cursor = new Date(today_str + 'T12:00:00Z');
    // Si rien n'est encore validé aujourd'hui, la série d'hier reste active.
    if (!daySet.has(today_str)) cursor.setUTCDate(cursor.getUTCDate() - 1);
    while (daySet.has(cursor.toISOString().slice(0, 10))) {
      streak++;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }

    // Sélection intelligente de la notion du jour :
    // 1) priorise une notion liée à une leçon récente non encore maîtrisée ;
    // 2) sinon une notion publiée non encore maîtrisée ;
    // 3) sinon rotation déterministe sur tout le dictionnaire.
    const [progressInfo] = await q('SELECT COALESCE(max(day), 0)::int AS max_day FROM progress WHERE user_id = $1', [uid]);
    const targetDay = Math.min(90, Math.max(1, (progressInfo?.max_day || 0) + 1));

    const candidates = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.category_slug, c.name AS category_name,
              t.level, LEFT(t.definition, 210) AS definition,
              p.status AS user_status, COALESCE(p.is_favorite, false) AS is_favorite,
              ($2 = ANY(t.lesson_days)) AS matches_lesson
       FROM vocab_terms t
       LEFT JOIN vocab_categories c ON c.slug = t.category_slug
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE t.status = 'published'
       ORDER BY
         CASE WHEN p.status = 'maitrise' THEN 2 WHEN p.status IS NULL THEN 0 ELSE 1 END,
         CASE WHEN $2 = ANY(t.lesson_days) THEN 0 ELSE 1 END,
         t.id ASC`,
      [uid, targetDay]
    );
    const poolSize = candidates.length;
    const pool = candidates.filter(c => c.user_status !== 'maitrise');
    const chosenList = pool.length ? pool : candidates;
    const dailyTerm = chosenList.length
      ? chosenList[Math.abs(day_seed + uid) % Math.min(chosenList.length, 25)]
      : null;

    // Bonus 5 min : 1 révision due + 1 verbe/acronyme/framework non maîtrisé.
    const [dueCount] = await q(
      `SELECT count(*)::int AS n FROM vocab_user_progress p
       JOIN vocab_terms t ON t.slug = p.term_slug AND t.status = 'published'
       WHERE p.user_id = $1 AND p.attempts > 0 AND p.next_review_at IS NOT NULL AND p.next_review_at <= now()`,
      [uid]
    );
    const bonusRows = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.category_slug, t.level, p.status AS user_status
       FROM vocab_terms t
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $1
       WHERE t.status = 'published'
         AND t.category_slug IN ('action-verbs', 'tech-acronyms', 'frameworks')
         AND COALESCE(p.status, '') <> 'maitrise'
         AND t.slug <> $2
       ORDER BY t.id ASC
       LIMIT 30`,
      [uid, dailyTerm?.slug || '']
    );
    const bonus = [];
    if (bonusRows.length) {
      const start = Math.abs(day_seed) % bonusRows.length;
      for (let i = 0; i < Math.min(2, bonusRows.length); i++) {
        bonus.push(bonusRows[(start + i * 7) % bonusRows.length]);
      }
    }

    res.json({
      date: today_str,
      target_day: targetDay,
      practical: {
        done: practicalDone,
        started: practicalStarted,
        remaining_seconds: seance ? seance.reste : 7200,
      },
      today: {
        viewed: viewed_today,
        evals: todayStats.evals_today,
        passed: todayStats.passed_today,
        goal_done: todayStats.passed_today >= 1,
      },
      streak_days: streak,
      due_reviews: dueCount.n,
      total_published: poolSize,
      daily_term: dailyTerm,
      bonus_terms: bonus,
    });
  }));

  /* ---------- VOCABULAIRE ASSOCIÉ À UNE LEÇON (Vocabulary to Master) ---------- */
  app.get('/api/vocab/lesson/:day', ready(async (req, res) => {
    const day = Number(req.params.day);
    if (!Number.isInteger(day) || day < 1 || day > 90) return bad(res, 'Jour invalide.');
    const terms = await q(
      `SELECT t.slug, t.term, t.translation_fr, t.level, t.category_slug,
              LEFT(t.definition, 200) AS definition,
              (t.quiz_question IS NOT NULL AND t.quiz_choices IS NOT NULL) AS has_quiz,
              p.status AS user_status, COALESCE(p.is_favorite, false) AS is_favorite,
              p.attempts, p.correct_attempts
       FROM vocab_terms t
       LEFT JOIN vocab_user_progress p ON p.term_slug = t.slug AND p.user_id = $2
       WHERE t.status = 'published' AND $1 = ANY(t.lesson_days)
       ORDER BY CASE t.level WHEN 'debutant' THEN 1 WHEN 'intermediaire' THEN 2 WHEN 'avance' THEN 3 ELSE 4 END, t.term`,
      [day, req.user.id]
    );
    res.json({ day, terms });
  }));

  /* ---------- MODULE DEVELOPER COMMUNICATION ---------- */
  app.get('/api/vocab/communication/exercises', ready(async (req, res) => {
    const rows = await q(
      `SELECT exercise_slug,
              count(*)::int AS attempts,
              max(score)::int AS best_score,
              bool_or(passed) AS passed,
              max(created_at) AS last_at
       FROM vocab_comm_attempts WHERE user_id = $1
       GROUP BY exercise_slug`,
      [req.user.id]
    );
    const bySlug = new Map(rows.map(r => [r.exercise_slug, r]));
    res.json({
      mode: 'analyse-pedagogique-locale',
      types: COMMUNICATION_TYPES,
      exercises: COMMUNICATION_EXERCISES.map(ex => ({
        slug: ex.slug,
        type: ex.type,
        type_label: COMMUNICATION_TYPES[ex.type] || ex.type,
        level: ex.level,
        title: ex.title,
        context: ex.context,
        prompt: ex.prompt,
        min_words: ex.min_words,
        linked_terms: ex.linked_terms || [],
        progress: bySlug.get(ex.slug) || { attempts: 0, best_score: null, passed: false, last_at: null },
      })),
    });
  }));

  app.post('/api/vocab/communication/evaluate', ready(async (req, res) => {
    const exerciseSlug = String(req.body.exercise_slug || '').trim();
    const responseText = String(req.body.response || '').trim().slice(0, 6000);
    const ex = COMMUNICATION_EXERCISES.find(x => x.slug === exerciseSlug);
    if (!ex) return bad(res, 'Exercice introuvable.', 404);
    if (responseText.length < 15) return bad(res, 'Écris une explication d’au moins quelques mots avant de soumettre.');

    const termRows = await q("SELECT term FROM vocab_terms WHERE status = 'published'");
    const feedback = evaluateCommunicationResponse(ex, responseText, termRows.map(r => r.term));

    const [{ cnt }] = await q(
      'SELECT count(*)::int AS cnt FROM vocab_comm_attempts WHERE user_id=$1 AND exercise_slug=$2',
      [req.user.id, ex.slug]
    );
    const attemptNumber = cnt + 1;
    await q(
      `INSERT INTO vocab_comm_attempts(
         user_id, exercise_slug, exercise_type, response_text, score,
         accuracy_score, clarity_score, precision_score, passed, feedback, attempt_number
       ) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11)`,
      [
        req.user.id, ex.slug, ex.type, responseText, feedback.score,
        feedback.accuracy_score, feedback.clarity_score, feedback.precision_score,
        feedback.passed, JSON.stringify(feedback), attemptNumber,
      ]
    );

    // Preuve pédagogique complémentaire pour les termes liés réellement maîtrisés en communication.
    if (feedback.passed && Array.isArray(ex.linked_terms) && ex.linked_terms.length) {
      for (const slug of ex.linked_terms.slice(0, 3)) {
        const [t] = await q("SELECT slug, term FROM vocab_terms WHERE slug=$1 AND status='published'", [slug]);
        if (!t) continue;
        await q(
          `INSERT INTO vocab_evaluations(user_id, term_slug, term_label, source, passed, score, answer_summary)
           VALUES($1,$2,$3,'communication',true,$4,$5)`,
          [req.user.id, t.slug, t.term, feedback.score, `Exercice : ${ex.title}`.slice(0, 180)]
        );
      }
    }

    res.json({ attempt_number: attemptNumber, ...feedback });
  }));

  app.get('/api/vocab/communication/history', ready(async (req, res) => {
    const history = await q(
      `SELECT id, exercise_slug, exercise_type, response_text, score, accuracy_score,
              clarity_score, precision_score, passed, feedback, attempt_number, created_at
       FROM vocab_comm_attempts WHERE user_id = $1
       ORDER BY created_at DESC LIMIT 30`,
      [req.user.id]
    );
    const exMap = new Map(COMMUNICATION_EXERCISES.map(e => [e.slug, e.title]));
    res.json({
      history: history.map(hRow => ({
        ...hRow,
        exercise_title: exMap.get(hRow.exercise_slug) || hRow.exercise_slug,
        type_label: COMMUNICATION_TYPES[hRow.exercise_type] || hRow.exercise_type,
      })),
    });
  }));

  /* ==================== ADMINISTRATION (SÉPARÉE, is_admin OBLIGATOIRE) ==================== */
  app.get('/api/admin/vocab/overview', readyAdmin(async (req, res) => {
    const [counts] = await q(
      `SELECT count(*)::int AS total,
              count(*) FILTER (WHERE status='published')::int AS published,
              count(*) FILTER (WHERE status='review')::int AS review,
              count(*) FILTER (WHERE status='draft')::int AS draft,
              count(*) FILTER (WHERE status='archived')::int AS archived
       FROM vocab_terms`
    );
    const [{ cat_count }] = await q('SELECT count(*)::int AS cat_count FROM vocab_categories');
    const [{ path_count }] = await q('SELECT count(*)::int AS path_count FROM vocab_paths');
    const [{ eval_count }] = await q('SELECT count(*)::int AS eval_count FROM vocab_evaluations');
    res.json({ ...counts, categories: cat_count, paths: path_count, evaluations: eval_count });
  }));

  app.get('/api/admin/vocab/terms', readyAdmin(async (req, res) => {
    const search = String(req.query.q || '').trim();
    const status = String(req.query.status || '').trim();
    const where = [];
    const params = [];
    if (search) {
      params.push('%' + search + '%');
      where.push(`(t.term ILIKE $${params.length} OR t.translation_fr ILIKE $${params.length} OR t.slug ILIKE $${params.length})`);
    }
    if (TERM_STATUSES.includes(status)) {
      params.push(status);
      where.push(`t.status = $${params.length}`);
    }
    const sqlWhere = where.length ? 'WHERE ' + where.join(' AND ') : '';
    const rows = await q(
      `SELECT t.*, c.name AS category_name
       FROM vocab_terms t
       LEFT JOIN vocab_categories c ON c.slug = t.category_slug
       ${sqlWhere}
       ORDER BY t.updated_at DESC, t.id DESC
       LIMIT 250`,
      params
    );
    res.json({ terms: rows });
  }));

  app.post('/api/admin/vocab/terms', readyAdmin(async (req, res) => {
    const { error, data } = validateTermPayload(req.body, false);
    if (error) return bad(res, error);
    const [existing] = await q('SELECT id FROM vocab_terms WHERE slug = $1', [data.slug]);
    if (existing) return bad(res, 'Une notion avec cet identifiant existe déjà.');
    const [created] = await q(
      `INSERT INTO vocab_terms(
        slug,term,translation_fr,category_slug,level,tracks,definition,deep_explanation,
        use_cases,code_example,code_lang,technologies,related_slugs,lesson_days,aliases,
        quiz_question,quiz_choices,quiz_correct,quiz_explanation,status,created_by,reviewed_by,reviewed_at
      ) VALUES(
        $1,$2,$3,$4,$5,$6,$7,$8,
        $9::jsonb,$10,$11,$12::jsonb,$13::jsonb,$14,$15,
        $16,$17::jsonb,$18,$19,$20,$21,$22,$23
      ) RETURNING *`,
      [
        data.slug, data.term, data.translation_fr, data.category_slug, data.level, data.tracks,
        data.definition, data.deep_explanation,
        JSON.stringify(data.use_cases), data.code_example, data.code_lang,
        JSON.stringify(data.technologies), JSON.stringify(data.related_slugs),
        data.lesson_days, data.aliases,
        data.quiz_question, data.quiz_choices ? JSON.stringify(data.quiz_choices) : null,
        data.quiz_correct, data.quiz_explanation, data.status, req.user.id,
        data.status === 'published' ? req.user.id : null,
        data.status === 'published' ? new Date().toISOString() : null,
      ]
    );
    invalidateIndexCache();
    res.status(201).json({ term: created });
  }));

  app.put('/api/admin/vocab/terms/:id', readyAdmin(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return bad(res, 'Identifiant invalide.');
    const [current] = await q('SELECT * FROM vocab_terms WHERE id = $1', [id]);
    if (!current) return bad(res, 'Notion introuvable.', 404);
    const { error, data } = validateTermPayload({ ...current, ...req.body }, true);
    if (error) return bad(res, error);
    // On préserve le slug si des élèves ont déjà un historique, sauf modification explicite sans conflit.
    const [conflict] = await q('SELECT id FROM vocab_terms WHERE slug = $1 AND id <> $2', [data.slug, id]);
    if (conflict) return bad(res, 'Cet identifiant est déjà utilisé par une autre notion.');
    const [updated] = await q(
      `UPDATE vocab_terms SET
        slug=$1, term=$2, translation_fr=$3, category_slug=$4, level=$5, tracks=$6,
        definition=$7, deep_explanation=$8, use_cases=$9::jsonb, code_example=$10,
        code_lang=$11, technologies=$12::jsonb, related_slugs=$13::jsonb, lesson_days=$14,
        aliases=$15, quiz_question=$16, quiz_choices=$17::jsonb, quiz_correct=$18,
        quiz_explanation=$19, status=$20,
        reviewed_by = CASE WHEN $20='published' THEN $21 ELSE reviewed_by END,
        reviewed_at = CASE WHEN $20='published' THEN now() ELSE reviewed_at END,
        updated_at = now()
       WHERE id=$22 RETURNING *`,
      [
        data.slug, data.term, data.translation_fr, data.category_slug, data.level, data.tracks,
        data.definition, data.deep_explanation, JSON.stringify(data.use_cases), data.code_example,
        data.code_lang, JSON.stringify(data.technologies), JSON.stringify(data.related_slugs),
        data.lesson_days, data.aliases, data.quiz_question,
        data.quiz_choices ? JSON.stringify(data.quiz_choices) : null, data.quiz_correct,
        data.quiz_explanation, data.status, req.user.id, id,
      ]
    );
    invalidateIndexCache();
    res.json({ term: updated });
  }));

  app.post('/api/admin/vocab/terms/:id/status', readyAdmin(async (req, res) => {
    const id = Number(req.params.id);
    const status = String(req.body.status || '').trim();
    if (!Number.isInteger(id) || !TERM_STATUSES.includes(status)) return bad(res, 'Requête invalide.');
    const [updated] = await q(
      `UPDATE vocab_terms SET status=$1,
         reviewed_by = CASE WHEN $1='published' THEN $2 ELSE reviewed_by END,
         reviewed_at = CASE WHEN $1='published' THEN now() ELSE reviewed_at END,
         updated_at = now()
       WHERE id=$3 RETURNING id, slug, term, status, reviewed_at`,
      [status, req.user.id, id]
    );
    if (!updated) return bad(res, 'Notion introuvable.', 404);
    invalidateIndexCache();
    res.json({ term: updated });
  }));

  // Suppression sécurisée : n'altère JAMAIS vocab_user_progress ni vocab_evaluations.
  app.delete('/api/admin/vocab/terms/:id', readyAdmin(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return bad(res, 'Identifiant invalide.');
    const mode = req.query.hard === '1' ? 'hard' : 'archive';
    if (mode === 'archive') {
      const [row] = await q("UPDATE vocab_terms SET status='archived', updated_at=now() WHERE id=$1 RETURNING id, slug, status", [id]);
      if (!row) return bad(res, 'Notion introuvable.', 404);
      invalidateIndexCache();
      return res.json({ archived: true, term: row });
    }
    const [row] = await q('DELETE FROM vocab_terms WHERE id=$1 RETURNING id, slug', [id]);
    if (!row) return bad(res, 'Notion introuvable.', 404);
    invalidateIndexCache();
    res.json({ deleted: true, term: row });
  }));

  app.get('/api/admin/vocab/categories', readyAdmin(async (req, res) => {
    const rows = await q(
      `SELECT c.*, count(t.id)::int AS count
       FROM vocab_categories c
       LEFT JOIN vocab_terms t ON t.category_slug = c.slug
       GROUP BY c.id ORDER BY c.sort_order, c.name`
    );
    res.json({ categories: rows });
  }));

  app.post('/api/admin/vocab/categories', readyAdmin(async (req, res) => {
    const name = String(req.body.name || '').trim().slice(0, 100);
    const name_fr = String(req.body.name_fr || name).trim().slice(0, 100);
    const description = String(req.body.description || '').trim().slice(0, 400);
    const icon = String(req.body.icon || 'code').trim().slice(0, 24);
    const sort_order = Number(req.body.sort_order || 20);
    const slug = slugify(req.body.slug || name);
    if (!slug || name.length < 2) return bad(res, 'Nom de catégorie invalide.');
    const [cat] = await q(
      `INSERT INTO vocab_categories(slug,name,name_fr,description,icon,sort_order)
       VALUES($1,$2,$3,$4,$5,$6)
       ON CONFLICT(slug) DO UPDATE SET name=$2, name_fr=$3, description=$4, icon=$5, sort_order=$6
       RETURNING *`,
      [slug, name, name_fr, description, icon, Number.isFinite(sort_order) ? sort_order : 20]
    );
    res.json({ category: cat });
  }));

  app.get('/api/admin/vocab/paths', readyAdmin(async (req, res) => {
    const rows = await q('SELECT * FROM vocab_paths ORDER BY sort_order, name');
    res.json({ paths: rows });
  }));

  app.post('/api/admin/vocab/paths', readyAdmin(async (req, res) => {
    const name = String(req.body.name || '').trim().slice(0, 120);
    const description = String(req.body.description || '').trim().slice(0, 500);
    const track = TRACKS.includes(req.body.track) ? req.body.track : 'fullstack';
    const sort_order = Number(req.body.sort_order || 10);
    const slug = slugify(req.body.slug || name);
    const term_slugs = toStringList(req.body.term_slugs).map(slugify).filter(Boolean);
    if (!slug || name.length < 2) return bad(res, 'Nom de parcours invalide.');
    const [row] = await q(
      `INSERT INTO vocab_paths(slug,name,description,track,term_slugs,sort_order,updated_at)
       VALUES($1,$2,$3,$4,$5::jsonb,$6,now())
       ON CONFLICT(slug) DO UPDATE SET name=$2, description=$3, track=$4, term_slugs=$5::jsonb, sort_order=$6, updated_at=now()
       RETURNING *`,
      [slug, name, description, track, JSON.stringify([...new Set(term_slugs)]), Number.isFinite(sort_order) ? sort_order : 10]
    );
    res.json({ path: row });
  }));
}

module.exports = {
  routes,
  computeNextReview,
  validateTermPayload,
  LEVELS,
  TRACKS,
};
