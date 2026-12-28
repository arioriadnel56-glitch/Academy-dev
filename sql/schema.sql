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
