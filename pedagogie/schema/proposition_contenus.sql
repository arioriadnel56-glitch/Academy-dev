-- PROPOSITION, à valider avant tout usage. Ajoute des tables « cma_* » ; ne modifie aucune table existante.
BEGIN;
CREATE TABLE cma_tracks(id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN('tronc','specialisation','commun')), title TEXT NOT NULL);
CREATE TABLE cma_modules(id TEXT PRIMARY KEY, track_id TEXT NOT NULL REFERENCES cma_tracks, position INT NOT NULL, title TEXT NOT NULL);
CREATE TABLE cma_items(id TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN('lecon','concept','exemple','exercice','quiz','projet')));
CREATE TABLE cma_item_versions(
  item_id TEXT REFERENCES cma_items, version TEXT, title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'brouillon' CHECK(status IN('brouillon','teste','relu_technique','relu_pedagogique','publie','retire')),
  content JSONB NOT NULL, -- sections, objectifs, vocabulaire, code, questions, fiche de révision
  author TEXT NOT NULL, reviewer TEXT, verified_on DATE,
  PRIMARY KEY(item_id,version),
  CHECK(status NOT IN('relu_technique','relu_pedagogique','publie') OR (reviewer IS NOT NULL AND reviewer<>author)));
CREATE TABLE cma_schedule(track_id TEXT REFERENCES cma_tracks, day INT CHECK(day BETWEEN 1 AND 90), module_id TEXT REFERENCES cma_modules,
  item_id TEXT, version TEXT, position INT NOT NULL DEFAULT 1, PRIMARY KEY(track_id,day,position),
  FOREIGN KEY(item_id,version) REFERENCES cma_item_versions);
CREATE TABLE cma_competencies(id TEXT PRIMARY KEY, track_id TEXT NOT NULL REFERENCES cma_tracks, label TEXT NOT NULL);
CREATE TABLE cma_item_competencies(item_id TEXT REFERENCES cma_items, competency_id TEXT REFERENCES cma_competencies, PRIMARY KEY(item_id,competency_id));
CREATE TABLE cma_sources(id TEXT PRIMARY KEY, name TEXT NOT NULL, url TEXT NOT NULL, owner TEXT, license TEXT NOT NULL, reuse TEXT NOT NULL, checked_on DATE, proof TEXT);
CREATE TABLE cma_item_sources(item_id TEXT, version TEXT, source_id TEXT REFERENCES cma_sources, usage TEXT NOT NULL CHECK(usage IN('reference','extrait_attribue')),
  url TEXT NOT NULL, PRIMARY KEY(item_id,version,source_id,url), FOREIGN KEY(item_id,version) REFERENCES cma_item_versions);
CREATE TABLE cma_tests(item_id TEXT, version TEXT, name TEXT, hidden BOOLEAN NOT NULL, spec JSONB NOT NULL,
  PRIMARY KEY(item_id,version,name), FOREIGN KEY(item_id,version) REFERENCES cma_item_versions);
-- à part : jamais envoyée au navigateur avant la réussite
CREATE TABLE cma_solutions(item_id TEXT, version TEXT, code TEXT, explanation TEXT NOT NULL, hints JSONB NOT NULL DEFAULT '[]',
  PRIMARY KEY(item_id,version), FOREIGN KEY(item_id,version) REFERENCES cma_item_versions);
CREATE TABLE cma_attempts(id BIGSERIAL PRIMARY KEY, user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id TEXT, version TEXT, code TEXT NOT NULL, results JSONB NOT NULL, passed BOOLEAN NOT NULL,
  runner TEXT NOT NULL CHECK(runner IN('navigateur','serveur_isole')), hints_used INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(), FOREIGN KEY(item_id,version) REFERENCES cma_item_versions);
CREATE INDEX cma_attempts_user ON cma_attempts(user_id,item_id);
COMMIT;
