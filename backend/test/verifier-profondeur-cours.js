// Vérifie que les 90 journées disposent bien d'un cours enrichi chargé par l'application.
const lessons = require('../data/lecons/index.js');
const problems = [];
for (let day = 1; day <= 90; day++) {
  const lesson = lessons[day] || lessons.cours[day];
  if (!lesson) {
    problems.push(`Jour ${day} : aucun cours chargé`);
    continue;
  }
  const sections = lesson.sections || [];
  const words = sections.reduce((sum, [, body]) => sum + String(body || '').split(/\s+/).filter(Boolean).length, 0);
  if (sections.length < 2) problems.push(`Jour ${day} : moins de deux parties de cours`);
  if (words < 100) problems.push(`Jour ${day} : cours trop court (${words} mots)`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Les 90 jours possèdent un cours chargé avec au moins deux parties et 100 mots.');
