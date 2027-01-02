// Chaque exemple Python des cours approfondis doit s'exécuter (si Python est installé).
const fs = require('fs'), path = require('path'), os = require('os');
const { spawnSync } = require('child_process');
if (spawnSync('python3', ['--version']).status !== 0) { console.log('Python absent : exemples non exécutés.'); process.exit(0); }
const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'cours-'));
const blocs = [...fs.readFileSync(path.join(__dirname, '../data/approfondi/03-python.md'), 'utf8').matchAll(/```python\n([\s\S]*?)```/g)];
let fautes = 0;
for (const [, code] of blocs) {
  const r = spawnSync('python3', ['-c', code], { cwd: dossier, input: '12\n', encoding: 'utf8', timeout: 5000 });
  if (r.status !== 0) { fautes++; console.error(code, r.stderr); }
}
console.log(`${blocs.length} exemples Python exécutés, ${fautes} en échec.`);


// Les requêtes SQL, jour par jour, dans une base neuve (les messages d'erreur font échouer le test).
const sql = `
import sqlite3, re, sys
texte = open(sys.argv[1], encoding='utf-8').read()
fautes = n = 0
for jour in re.split(r'^# Jour ', texte, flags=re.M)[1:]:
    base = sqlite3.connect(':memory:')
    for bloc in re.findall(r'\`\`\`sql\\n([\\s\\S]*?)\`\`\`', jour):
        n += 1
        try: base.executescript(bloc)
        except Exception as e: fautes += 1; print('Jour', jour.split()[0], e, file=sys.stderr)
print(f'{n} blocs SQL exécutés, {fautes} en échec.')
sys.exit(1 if fautes else 0)
`;
const s = spawnSync('python3', ['-c', sql, path.join(__dirname, '../data/approfondi/04-sql-projet.md')], { encoding: 'utf8' });
process.stdout.write(s.stdout); process.stderr.write(s.stderr);

// JavaScript (node) et commandes Git (bash), chacun dans un dossier neuf.
const web = ['00-cours-unifies', '02-javascript', '05-web-applicatif', '06-projet-final'].map(f => fs.readFileSync(path.join(__dirname, '../data/approfondi', f + '.md'), 'utf8')).join('\n');
let faux = 0, n = 0;
const essayer = (langue, commande, args) => {
  for (const [, code] of web.matchAll(new RegExp('```' + langue + '\\n([\\s\\S]*?)```', 'g'))) {
    n++;
    const r = spawnSync(commande, [...args, code], { cwd: fs.mkdtempSync(path.join(os.tmpdir(), 'ex-')), encoding: 'utf8', timeout: 8000,
      env: { ...process.env, GIT_AUTHOR_NAME: 'a', GIT_AUTHOR_EMAIL: 'a@ex.com', GIT_COMMITTER_NAME: 'a', GIT_COMMITTER_EMAIL: 'a@ex.com' } });
    if (r.status !== 0 || /Assertion failed/.test(r.stderr)) { faux++; console.error(code, r.stderr); }
  }
};
essayer('js', process.execPath, ['-e']);
if (spawnSync('git', ['--version']).status === 0) essayer('bash', 'bash', ['-ec']);
console.log(`${n} exemples JavaScript et Git exécutés, ${faux} en échec.`);

process.exit(fautes || s.status || faux ? 1 : 0);
