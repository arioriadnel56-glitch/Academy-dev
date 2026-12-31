CREATE TABLE IF NOT EXISTS users(id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL, is_admin BOOLEAN NOT NULL DEFAULT false, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS progress(user_id INT REFERENCES users ON DELETE CASCADE, day INT CHECK(day BETWEEN 1 AND 90),
  code TEXT NOT NULL, done_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY(user_id,day));
CREATE TABLE IF NOT EXISTS projects(user_id INT REFERENCES users ON DELETE CASCADE, slug TEXT, code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'soumis' CHECK(status IN('soumis','valide','a_revoir')), PRIMARY KEY(user_id,slug));
CREATE TABLE IF NOT EXISTS certificates(id UUID PRIMARY KEY DEFAULT gen_random_uuid(), user_id INT REFERENCES users ON DELETE CASCADE,
  title TEXT NOT NULL, issued_at TIMESTAMPTZ NOT NULL DEFAULT now(), UNIQUE(user_id,title));
CREATE TABLE IF NOT EXISTS payments(tx_id TEXT PRIMARY KEY, user_id INT REFERENCES users ON DELETE CASCADE,
  level INT NOT NULL, amount INT NOT NULL, paid BOOLEAN NOT NULL DEFAULT false);

-- Mises à jour (sans danger à réexécuter sur une base existante)
ALTER TABLE payments ALTER COLUMN tx_id TYPE TEXT;
ALTER TABLE payments ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'PENDING';
ALTER TABLE payments ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT now();
ALTER TABLE users ADD COLUMN IF NOT EXISTS photo TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS note TEXT;
CREATE TABLE IF NOT EXISTS login_fails(email TEXT NOT NULL, at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS login_fails_email ON login_fails(email, at);
ALTER TABLE users ADD COLUMN IF NOT EXISTS public_profile BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS contact_ok BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS lien TEXT;
CREATE TABLE IF NOT EXISTS seances(user_id INT REFERENCES users(id) ON DELETE CASCADE, jour DATE, debut TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY(user_id,jour));
CREATE OR REPLACE FUNCTION jour_relu() RETURNS trigger AS $$ BEGIN
 IF NEW.status='valide' AND NEW.slug LIKE 'jour-%' THEN INSERT INTO progress(user_id,day,code) VALUES(NEW.user_id,substr(NEW.slug,6)::int,NEW.code) ON CONFLICT DO NOTHING; END IF; RETURN NEW; END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS jour_relu ON projects;
CREATE TRIGGER jour_relu AFTER UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION jour_relu();
ALTER TABLE seances ADD COLUMN IF NOT EXISTS restant INT NOT NULL DEFAULT 7200;
ALTER TABLE seances ADD COLUMN IF NOT EXISTS reprise TIMESTAMPTZ DEFAULT now();
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_ok BOOLEAN NOT NULL DEFAULT true;
CREATE TABLE IF NOT EXISTS jetons(hash TEXT PRIMARY KEY, user_id INT REFERENCES users(id) ON DELETE CASCADE, genre TEXT NOT NULL, expire TIMESTAMPTZ NOT NULL);
-- Progression dans une leçon : parties du cours lues, quiz réussi, pratique terminée.
CREATE TABLE IF NOT EXISTS etapes(user_id INT REFERENCES users(id) ON DELETE CASCADE, day INT CHECK(day BETWEEN 1 AND 90),
  lu INT NOT NULL DEFAULT 0, quiz BOOLEAN NOT NULL DEFAULT false, pratique BOOLEAN NOT NULL DEFAULT false, PRIMARY KEY(user_id,day));

-- Dossiers et fichiers de travail de chaque élève (un espace par leçon ou projet).
CREATE TABLE IF NOT EXISTS espaces(
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  cle TEXT CHECK (length(cle) <= 40),
  contenu TEXT NOT NULL,
  maj TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, cle)
);

-- ============================================================================
-- DEVELOPER DICTIONARY, VOCABULARY PROGRESSION & COMMUNICATION TECHNIQUE
-- Système strictement séparé de progress / etapes / seances (compteur 2 h).
-- ============================================================================

CREATE TABLE IF NOT EXISTS vocab_categories(
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  name_fr TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon TEXT NOT NULL DEFAULT 'code',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS vocab_terms(
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  term TEXT NOT NULL,
  translation_fr TEXT NOT NULL,
  category_slug TEXT REFERENCES vocab_categories(slug) ON DELETE SET NULL,
  level TEXT NOT NULL CHECK (level IN ('debutant','intermediaire','avance','professionnel')),
  tracks TEXT[] NOT NULL DEFAULT ARRAY['fullstack']::TEXT[],
  definition TEXT NOT NULL,
  deep_explanation TEXT NOT NULL,
  use_cases JSONB NOT NULL DEFAULT '[]'::jsonb,
  code_example TEXT NOT NULL DEFAULT '',
  code_lang TEXT NOT NULL DEFAULT 'js',
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  lesson_days INT[] NOT NULL DEFAULT ARRAY[]::INT[],
  aliases TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  quiz_question TEXT,
  quiz_choices JSONB,
  quiz_correct INT,
  quiz_explanation TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','review','published','archived')),
  popularity INT NOT NULL DEFAULT 0,
  created_by INT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_by INT REFERENCES users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS vocab_terms_category_idx ON vocab_terms(category_slug);
CREATE INDEX IF NOT EXISTS vocab_terms_level_idx ON vocab_terms(level);
CREATE INDEX IF NOT EXISTS vocab_terms_status_idx ON vocab_terms(status);
CREATE INDEX IF NOT EXISTS vocab_terms_days_gin ON vocab_terms USING GIN(lesson_days);
CREATE INDEX IF NOT EXISTS vocab_terms_tracks_gin ON vocab_terms USING GIN(tracks);
CREATE INDEX IF NOT EXISTS vocab_terms_aliases_gin ON vocab_terms USING GIN(aliases);

CREATE TABLE IF NOT EXISTS vocab_paths(
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  track TEXT NOT NULL DEFAULT 'fullstack',
  term_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Pas de clé étrangère destructrice sur term_slug : les modifications ou suppressions
-- administratives n'altèrent jamais rétroactivement l'historique d'un élève.
CREATE TABLE IF NOT EXISTS vocab_user_progress(
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  term_slug TEXT NOT NULL,
  term_label TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'decouvert' CHECK (status IN ('decouvert','en_cours','maitrise')),
  is_favorite BOOLEAN NOT NULL DEFAULT false,
  views INT NOT NULL DEFAULT 0,
  last_viewed_at TIMESTAMPTZ,
  attempts INT NOT NULL DEFAULT 0,
  correct_attempts INT NOT NULL DEFAULT 0,
  ease NUMERIC(4,2) NOT NULL DEFAULT 2.50,
  interval_days INT NOT NULL DEFAULT 0,
  repetitions INT NOT NULL DEFAULT 0,
  next_review_at TIMESTAMPTZ,
  last_practiced_at TIMESTAMPTZ,
  mastered_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, term_slug)
);

CREATE INDEX IF NOT EXISTS vocab_user_progress_review_idx ON vocab_user_progress(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS vocab_user_progress_fav_idx ON vocab_user_progress(user_id, is_favorite);

CREATE TABLE IF NOT EXISTS vocab_evaluations(
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  term_slug TEXT NOT NULL,
  term_label TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'quiz' CHECK (source IN ('quiz','review','lesson','communication')),
  passed BOOLEAN NOT NULL,
  score INT NOT NULL,
  answer_summary TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS vocab_evaluations_user_idx ON vocab_evaluations(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS vocab_comm_attempts(
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  exercise_slug TEXT NOT NULL,
  exercise_type TEXT NOT NULL,
  response_text TEXT NOT NULL,
  score INT NOT NULL,
  accuracy_score INT NOT NULL,
  clarity_score INT NOT NULL,
  precision_score INT NOT NULL,
  passed BOOLEAN NOT NULL,
  feedback JSONB NOT NULL,
  attempt_number INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS vocab_comm_attempts_user_idx ON vocab_comm_attempts(user_id, created_at DESC);

-- ============================================================================
-- MÉMOIRE DES ERREURS : ce qui a posé problème, et les fiches à réviser.
-- ============================================================================
CREATE TABLE IF NOT EXISTS erreurs(
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  source TEXT NOT NULL,            -- « jour-4 » ou « projet-portfolio »
  cle TEXT NOT NULL,               -- famille d'erreur, consigne ou question précise
  cause TEXT NOT NULL,             -- fiche explicative (data/causes.js)
  langue TEXT NOT NULL DEFAULT 'html',
  titre TEXT NOT NULL,
  avant TEXT,
  apres TEXT,
  conseil TEXT,
  fois INT NOT NULL DEFAULT 1,
  premiere TIMESTAMPTZ NOT NULL DEFAULT now(),
  derniere TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, source, cle)
);
CREATE TABLE IF NOT EXISTS essais(
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  n INT NOT NULL DEFAULT 0,        -- vérifications ratées
  PRIMARY KEY(user_id, source)
);
CREATE TABLE IF NOT EXISTS revisions(
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  cle TEXT NOT NULL,
  palier INT NOT NULL DEFAULT 0,
  revoir TIMESTAMPTZ,
  note TEXT NOT NULL DEFAULT '',   -- la règle « avec mes mots »
  PRIMARY KEY(user_id, cle)
);

-- ============================================================================
-- PAIEMENTS SYSTEME.IO : frais d'inscription et premium par niveau.
-- ============================================================================
CREATE TABLE IF NOT EXISTS reglages(cle TEXT PRIMARY KEY, valeur TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS offres(
  code TEXT PRIMARY KEY,           -- « inscription », « premium-1 » … « premium-6 »
  lien TEXT NOT NULL DEFAULT '',   -- page de paiement Systeme.io
  prix TEXT NOT NULL DEFAULT '',   -- prix affiché à l'élève
  plan TEXT NOT NULL DEFAULT '',   -- identifiant ou nom du plan tarifaire Systeme.io
  jours INT NOT NULL DEFAULT 0     -- durée d'accès par paiement ; 0 = jusqu'à annulation
);
CREATE TABLE IF NOT EXISTS ventes(
  ref TEXT PRIMARY KEY,
  email TEXT NOT NULL,             -- compte qui reçoit l'accès
  email_achat TEXT NOT NULL,       -- adresse utilisée pour payer
  offre TEXT,
  plan_id TEXT,
  plan_nom TEXT,
  etape_id TEXT,
  statut TEXT NOT NULL DEFAULT 'active' CHECK(statut IN('active','annulee')),
  source TEXT NOT NULL DEFAULT 'systemeio',
  message_id TEXT,
  cree TIMESTAMPTZ NOT NULL DEFAULT now(),
  expire TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS ventes_email ON ventes(email);
CREATE TABLE IF NOT EXISTS webhook_messages(id TEXT PRIMARY KEY, recu TIMESTAMPTZ NOT NULL DEFAULT now());
