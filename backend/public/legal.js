// Les pages Licence et Cookies affichent le contact réglé par l'administrateur (page « Réglages »).
fetch('/api/public').then(r => r.json()).then(r => {
  if (r.contact) document.querySelectorAll('.contact').forEach(e => { e.textContent = 'l’administration (' + r.contact + ')'; });
}).catch(() => {});
