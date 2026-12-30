/* Mémoire, bilan, anatomies et réglages Systeme.io. */
const carteMemoire = m => `<section class="bloc"><h2>${esc(m.titre)}</h2><p>${m.n} fois · jour ${m.jours.join(', ')}</p><p><b>Pourquoi tu as bloqué :</b> ${esc(m.pourquoi)}</p><p class="doux">Dernier message : ${esc(m.dernier)}</p>
  <details><summary>Que dois-tu retenir ? Réfléchis, puis ouvre</summary><p><b>${esc(m.retenir)}</b></p>${m.exemple ? `<pre>${esc(m.exemple)}</pre>` : ''}</details>
  ${m.anatomie ? '<p><a href="#anatomies">Voir l’anatomie</a></p>' : ''}</section>`;
function garder(liste) {
  const texte = liste.map(m => `■ ${m.titre}\nPourquoi : ${m.pourquoi}\nÀ retenir : ${m.retenir}\n${m.exemple}\n`).join('\n');
  Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([texte], { type: 'text/plain' })), download: 'ma-memoire.txt' }).click();
}
async function memoire() {
  const l = await api('memoire');
  app.innerHTML = `<h1>Ma mémoire</h1><p class="doux">Tes erreurs deviennent des choses à retenir.</p>${l.length ? '<button id="garder">Garder ma fiche</button>' + l.map(carteMemoire).join('') : '<p>Rien à revoir pour le moment.</p>'}`;
  if (l.length) document.getElementById('garder').onclick = () => garder(l);
}
async function bilan(jour) {
  const l = await apiAvant('memoire?day=' + jour);
  if (!l.length) return;
  const d = document.createElement('dialog');
  d.className = 'bilan';
  d.innerHTML = `<h2>Bilan du jour ${jour}</h2><p>Tu as surmonté ces difficultés. Voici comment les éviter.</p>${l.map(carteMemoire).join('')}<form method="dialog"><button type="button" class="sec">Garder ma fiche</button> <button>Continuer</button></form>`;
  d.querySelector('.sec').onclick = () => garder(l);
  d.onclose = () => d.remove();
  document.body.append(d); d.showModal();
}
let apiAvant;
addEventListener('DOMContentLoaded', () => {
  apiAvant = api;
  api = async (chemin, corps) => { const r = await apiAvant(chemin, corps); if (r?.ok && corps && /^days\/\d+$/.test(chemin)) bilan(chemin.split('/')[1]); return r; };
});

async function anatomies() {
  const l = await api('anatomies');
  app.innerHTML = '<h1>Anatomies</h1><p class="doux">Démonte chaque notion, couche par couche.</p>' + l.map(a => `<section class="bloc"><h2>${esc(a.titre)}</h2>${a.ouvert
    ? `<div class="anat"><div class="pile">${a.couches.map((c, i) => `<div class="couche" style="--i:${i}"><span>${esc(c[0])}</span></div>`).join('')}</div></div>
       <label>Démonter<input type="range" min="4" max="60" value="30"></label><p class="rangee">${a.couches.map((c, i) => `<button type="button" class="sec" data-i="${i}">${esc(c[0])}</button>`).join('')}</p><p class="info">Touche une couche.</p>`
    : `<p>Réservé au premium du niveau ${a.niveau}.</p>${a.lien ? `<a class="btn" href="${esc(a.lien)}" target="_blank" rel="noopener">S’abonner</a><p class="doux">Utilise la même adresse e-mail que ton compte.</p>` : ''}`}</section>`).join('');
  [...app.querySelectorAll('section')].forEach((s, n) => {
    if (!l[n].ouvert) return;
    s.querySelector('input').oninput = e => s.querySelector('.pile').style.setProperty('--e', e.target.value);
    s.querySelectorAll('[data-i]').forEach(b => { b.onclick = () => {
      s.querySelector('.info').textContent = l[n].couches[b.dataset.i][1];
      s.querySelectorAll('.couche').forEach((c, i) => c.classList.toggle('choisie', i === +b.dataset.i));
    }; });
  });
}
async function adminSysteme() {
  const d = await api('admin/systeme');
  app.innerHTML = `<h1>Paiements Systeme.io</h1><section class="bloc"><h2>1. Adresse du webhook</h2><p>Colle-la dans Systeme.io (action « Webhook » après une vente). Elle est secrète.</p><pre>${esc(d.url)}</pre></section>
  <section class="bloc"><h2>2. Tes offres</h2><p>Une par ligne : type | identifiant de l’offre | lien de paiement. Types : inscription, premium1 à premium6.</p><textarea id="offres" class="champ" rows="6">${esc(d.offres)}</textarea><button id="ok">Enregistrer</button></section>
  <section class="bloc"><h2>Derniers appels reçus</h2>${d.evenements.map(e => `<p>${e.quand} · ${esc(e.recu)}</p>`).join('') || '<p>Aucun.</p>'}</section>`;
  document.getElementById('ok').onclick = async () => { toast((await api('admin/systeme', { offres: document.getElementById('offres').value })).message); adminSysteme(); };
}
