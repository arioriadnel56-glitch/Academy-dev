// Mets ici l'adresse e-mail de contact de l'académie : elle s'affichera sur les pages Licence et Cookies.
const CONTACT_EMAIL = '';

if (CONTACT_EMAIL) {
  document.querySelectorAll('.contact').forEach(e => {
    const a = document.createElement('a');
    a.href = 'mailto:' + CONTACT_EMAIL;
    a.textContent = CONTACT_EMAIL;
    e.replaceChildren(a);
  });
}
