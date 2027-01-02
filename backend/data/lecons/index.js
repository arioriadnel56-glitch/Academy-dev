// Lit les cours écrits dans les fichiers .md de ce dossier (format décrit dans FORMAT.md).
const fs = require('fs');
const path = require('path');

// Découpe un texte aux lignes qui commencent par `mark`, sans couper les blocs de code.
function split(text, mark) {
  const parts = [{ head: '', lines: [] }];
  let inCode = false;
  for (const line of text.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    if (!inCode && line.startsWith(mark)) parts.push({ head: line.slice(mark.length).trim(), lines: [] });
    else parts[parts.length - 1].lines.push(line);
  }
  return parts.map(p => ({ head: p.head, body: p.lines.join('\n').trim() }));
}
const onlyCode = body => body.replace(/^```[a-z]*\n/, '').replace(/\n```$/, '');

function parseSteps(body) {
  const steps = [];
  let inCode = false;
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    if (!inCode && /^\d+\. /.test(line)) steps.push(line.replace(/^\d+\. /, ''));
    else if (steps.length) steps[steps.length - 1] += '\n' + line;
  }
  return steps.map(s => s.trim());
}

function parseQuiz(body) {
  const questions = [];
  for (const line of body.split('\n')) {
    const kind = line.slice(0, 2), text = line.slice(2).trim();
    if (kind === '? ') questions.push([text, [], -1]);
    else if (kind === '+ ' || kind === '- ') {
      const current = questions[questions.length - 1];
      if (kind === '+ ') current[2] = current[1].length;
      current[1].push(text);
    }
  }
  return questions;
}

function parseLesson(body) {
  const lesson = { sections: [], errors: [] };
  for (const { head, body: text } of split(body, '## ').slice(1)) {
    if (head === 'Objectif') lesson.goal = text;
    else if (head.startsWith('Cours : ')) lesson.sections.push([head.slice(8), text]);
    else if (head === 'Pratique') lesson.steps = parseSteps(text);
    else if (head.startsWith('Erreur : ')) {
      const [cause, fix] = text.split(/\n=> /);
      lesson.errors.push([head.slice(9), cause.trim(), (fix || '').trim()]);
    } else if (head === 'Exercice') lesson.exercise = text;
    else if (head === 'Départ') lesson.code = onlyCode(text);
    else if (head === 'Corrigé') lesson.solution = onlyCode(text);
    else if (head === 'Contrôles') {
      lesson.checks = text.split('\n').filter(l => l.startsWith('- ')).map(l => {
        const [label, pattern, min] = l.slice(2).split(' :: ');
        return [label, pattern, Number(min || 1)];
      });
    } else if (head === 'Quiz') lesson.questions = parseQuiz(text);
    else throw new Error('Rubrique inconnue dans un cours : ' + head);
  }
  return lesson;
}

const lessons = {};
for (const file of fs.readdirSync(__dirname).filter(f => /^\d.*\.md$/.test(f)).sort()) {
  const text = fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r/g, '');
  for (const { head, body } of split(text, '# Jour ').slice(1)) lessons[Number(head)] = parseLesson(body);
}
module.exports = lessons;

// Explications approfondies (dossier ../approfondi) : des parties de cours en plus, sans toucher aux exercices.
// Un jour sans cours rédigé (Python, par exemple) garde son exercice : il reçoit seulement le cours.
const plus = path.join(__dirname, '..', 'approfondi');
const cours = {};
// Un seul cours par jour. Les compléments s'ajoutent au cours d'origine ; les cours unifiés le remplacent.
const lire = file => split(fs.readFileSync(path.join(plus, file), 'utf8').replace(/\r/g, ''), '# Jour ').slice(1)
  .map(({ head, body }) => [Number(head), parseLesson(body)]);
for (const file of ['01-html-bases.md', '01b-html-css.md', '02-javascript.md', '03-python.md', '04-sql-projet.md', '05-web-applicatif.md', '06-projet-final.md', '09-methode.md']) {
  for (const [jour, ajout] of lire(file)) {
    const cible = lessons[jour] || (cours[jour] ||= { goal: ajout.goal, sections: [], errors: [] });
    cible.sections.push(...ajout.sections);
    cible.errors.push(...ajout.errors);
  }
}
for (const [jour, neuf] of [...lire('00-cours-unifies.md'), ...lire('07-renforcement-pedagogique.md').filter(([j]) => j === 17)]) {
  if (!lessons[jour]) continue;
  lessons[jour].sections = neuf.sections;
  if (neuf.errors.length) lessons[jour].errors = neuf.errors;
}
Object.defineProperty(module.exports, 'cours', { value: cours });
