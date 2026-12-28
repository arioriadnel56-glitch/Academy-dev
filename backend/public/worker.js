// Exécute le code de l'élève à part de la page : JavaScript, Python (Pyodide) et SQL (sql.js).
let py, SQL;

// Écrit les fichiers de l'élève, lance son programme, puis relit ce qu'il a créé.
const HARNAIS = `
import os, sys, json, shutil, runpy

def cma_lancer(donnees, chemin, racine):
    espace = json.loads(donnees)
    os.chdir('/')
    shutil.rmtree(racine, ignore_errors=True)
    os.makedirs(racine)
    for dossier in espace['d']:
        os.makedirs(os.path.join(racine, dossier), exist_ok=True)
    for nom, contenu in espace['f'].items():
        complet = os.path.join(racine, nom)
        os.makedirs(os.path.dirname(complet), exist_ok=True)
        with open(complet, 'w', encoding='utf-8', newline='') as f:
            f.write(contenu)
    programme = os.path.join(racine, chemin)
    ici = os.path.dirname(programme)
    os.chdir(ici)
    for nom, module in list(sys.modules.items()):
        if str(getattr(module, '__file__', '') or '').startswith(racine):
            del sys.modules[nom]
    sys.dont_write_bytecode = True
    sys.path.insert(0, ici)
    try:
        runpy.run_path(programme, run_name='__main__')
    except SystemExit:
        pass
    finally:
        sys.path.remove(ici)
        sys.stdout.flush()

def cma_relire(racine):
    fichiers, dossiers = {}, []
    for base, sous, noms in os.walk(racine):
        sous[:] = [d for d in sous if d != '__pycache__']
        for d in sous:
            dossiers.append(os.path.relpath(os.path.join(base, d), racine))
        for nom in noms:
            complet = os.path.join(base, nom)
            try:
                with open(complet, encoding='utf-8', newline='') as f:
                    fichiers[os.path.relpath(complet, racine)] = f.read(100000)
            except (UnicodeDecodeError, OSError):
                pass
    return json.dumps({'f': fichiers, 'd': dossiers})
`;

const texte = a => a.map(x => x !== null && typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ');

async function javascript({ code, fichiers, chemin = 'main.js' }, out) {
  const f = { ...(fichiers?.f || { [chemin]: code }) }, dossiers = new Set(fichiers?.d || []), cache = {};
  const ecrire = (...a) => { if (out.length < 500) out.push(texte(a)); };
  for (const m of ['log', 'info', 'warn', 'error', 'debug', 'table']) console[m] = ecrire;

  // On attend la fin des minuteurs (au plus 4 secondes).
  const attente = new Set(), planifier = self.setTimeout.bind(self), annuler = self.clearTimeout.bind(self), repeter = self.setInterval.bind(self), arreter = self.clearInterval.bind(self);
  const tenter = (fn, a) => { try { fn(...a); } catch (e) { out.push(`${e.name} : ${e.message}`); } };
  self.setTimeout = (fn, ms, ...a) => { const id = planifier(() => { attente.delete(id); tenter(fn, a); }, ms); attente.add(id); return id; };
  self.setInterval = (fn, ms, ...a) => { const id = repeter(() => tenter(fn, a), Math.max(ms || 0, 4)); attente.add(id); return id; };
  self.clearTimeout = id => { attente.delete(id); annuler(id); };
  self.clearInterval = id => { attente.delete(id); arreter(id); };

  const resoudre = (base, saisie) => {
    const parts = saisie.startsWith('/') || !base ? [] : base.split('/');
    for (const x of saisie.split('/')) if (x === '..') parts.pop(); else if (x && x !== '.') parts.push(x);
    return parts.join('/');
  };
  const dossierDe = p => p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '';
  const a = p => Object.prototype.hasOwnProperty.call(f, p);
  const absent = p => Object.assign(new Error(`aucun fichier « ${p} »`), { code: 'ENOENT' });
  const fsDe = base => ({
    readFileSync(p) { const c = resoudre(base, String(p)); if (!a(c)) throw absent(p); return f[c]; },
    writeFileSync(p, v) { const c = resoudre(base, String(p)); if (dossierDe(c) && !dossiers.has(dossierDe(c))) throw absent(dossierDe(c)); f[c] = String(v); },
    appendFileSync(p, v) { const c = resoudre(base, String(p)); this.writeFileSync(p, (a(c) ? f[c] : '') + v); },
    existsSync(p) { const c = resoudre(base, String(p)); return c === '' || a(c) || dossiers.has(c); },
    mkdirSync(p, o) { const c = resoudre(base, String(p)); if (dossierDe(c) && !dossiers.has(dossierDe(c))) { if (!o?.recursive) throw absent(dossierDe(c)); this.mkdirSync('/' + dossierDe(c), o); } dossiers.add(c); },
    readdirSync(p) { const c = resoudre(base, String(p)); return [...Object.keys(f), ...dossiers].filter(x => dossierDe(x) === c).map(x => x.slice(c ? c.length + 1 : 0)).sort(); },
    unlinkSync(p) { const c = resoudre(base, String(p)); if (!a(c)) throw absent(p); delete f[c]; },
  });

  const lancer = p => {
    if (cache[p]) return cache[p].exports;
    const module = cache[p] = { exports: {} };
    if (p.endsWith('.json')) return module.exports = JSON.parse(f[p]);
    const base = dossierDe(p);
    const require = nom => {
      if (nom === 'fs' || nom === 'node:fs') return fsDe(base);
      if (/^[./]/.test(nom)) {
        const c = resoudre(base, nom);
        const trouve = [c, c + '.js', c + '.json', (c ? c + '/' : '') + 'index.js'].find(a);
        if (trouve) return lancer(trouve);
      }
      throw new Error(`Le module « ${nom} » n’existe pas ici.`);
    };
    const Fonction = p === chemin ? (async () => {}).constructor : Function;
    const resultat = new Fonction('require', 'module', 'exports', '__dirname', f[p])(require, module, module.exports, '/' + base);
    return p === chemin ? resultat : module.exports;
  };

  await lancer(chemin);
  const limite = Date.now() + 4000;
  while (attente.size && Date.now() < limite) await new Promise(r => planifier(r, 20));
  if (attente.size) out.push('(arrêté : un minuteur tournait encore après 4 secondes)');
  return { f, d: [...dossiers] };
}

async function python({ code, fichiers, chemin = 'main.py', entree }, out) {
  if (!py) {
    const u = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
    importScripts(u + 'pyodide.js');
    py = await loadPyodide({ indexURL: u });
    py.runPython(HARNAIS);
  }
  py.setStdout({ batched: s => { if (out.length < 500) out.push(s); } });
  // input() lit ce qu'on envoie avec « echo … | python f.py » ; sinon il reçoit « Awa ».
  const lignes = entree === undefined ? null : entree.split('\n');
  let i = 0;
  py.setStdin({ stdin: () => !lignes ? 'Awa' : i < lignes.length ? lignes[i++] : null });
  const lancer = py.globals.get('cma_lancer'), relire = py.globals.get('cma_relire');
  try {
    lancer(JSON.stringify(fichiers || { f: { [chemin]: code }, d: [] }), chemin, '/tmp/espace');
    return JSON.parse(relire('/tmp/espace'));
  } finally { lancer.destroy(); relire.destroy(); }
}

async function sql({ code, setup }, out) {
  if (!SQL) {
    const u = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';
    importScripts(u + 'sql-wasm.js');
    SQL = await initSqlJs({ locateFile: f => u + f });
  }
  const db = new SQL.Database();
  try {
    db.run(setup);
    for (const r of db.exec(code)) for (const v of r.values) out.push(v.join(' | '));
  } finally { db.close(); }
}

// Ne garde de l'erreur Python que la partie qui concerne les fichiers de l'élève.
function lisible(message) {
  const lignes = message.split('\n'), debut = lignes.findIndex(x => x.includes('File "/tmp/espace/'));
  return (debut < 0 ? message : lignes.slice(debut).join('\n')).replaceAll('/tmp/espace/', '').trim();
}

onmessage = async ({ data }) => {
  const out = [];
  try {
    const fichiers = await { js: javascript, python, sql }[data.lang](data, out);
    postMessage({ out: out.join('\n'), fichiers: data.fichiers ? fichiers : undefined });
  } catch (e) {
    const message = data.lang === 'js' ? `${e.name || 'Erreur'} : ${e.message || e}` : lisible(String(e.message || e));
    postMessage({ out: out.join('\n'), err: message });
  }
};
