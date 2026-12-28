/* Lecture du cours à voix haute. */
const voix = window.speechSynthesis;
let lecture;
function arreter() {
  voix?.cancel();
  if (lecture) lecture.textContent = '▶ Écouter';
  lecture = null;
}
function ecouter(section, b) {
  const encours = lecture === b;
  arreter();
  if (encours) return;
  const copie = section.cloneNode(true);
  copie.querySelectorAll('button, pre, input').forEach(e => e.remove());
  copie.querySelectorAll('h2, p, li').forEach(e => e.append('. '));
  lecture = b; b.textContent = '■ Arrêter';
  const phrases = (copie.textContent.match(/[^.!?]+[.!?]*/g) || []).filter(p => /\p{L}/u.test(p));
  phrases.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p);
    u.lang = 'fr-FR'; u.rate = 0.9;
    if (i === phrases.length - 1) u.onend = arreter;
    voix.speak(u);
  });
}
addEventListener('hashchange', arreter);

// Dans chaque leçon : un bouton d'écoute par bloc (pas sur le quiz).
new MutationObserver(() => {
  for (const s of document.querySelectorAll('.cours > section:not([data-aide])')) {
    s.dataset.aide = 1;
    if (s.querySelector('form') || !voix) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sec'; b.textContent = '▶ Écouter';
    b.onclick = () => ecouter(s, b);
    s.prepend(b);
  }
}).observe(document.getElementById('app'), { childList: true, subtree: true });
