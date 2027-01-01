/* Missions VS Code : travailler dans le vrai éditeur, puis déposer le dossier. */
async function missionsPage(vue) {
  let liste;
  try { liste = await api('missions'); } catch (e) { return fail(e); }
  vue.innerHTML = `<h1>Missions VS Code</h1>
    <p>Fais chaque mission dans <a href="https://code.visualstudio.com/Download" target="_blank" rel="noopener">VS Code installé sur ton ordinateur</a>, puis dépose le dossier ici. Sans installation : <a href="https://vscode.dev" target="_blank" rel="noopener">vscode.dev</a> (sans terminal).</p>
    ${liste.map(m => `<details class="bloc" ${m.ouverte && !m.faite ? 'data-ouvrable' : ''}><summary><b>Jour ${m.jour} : ${esc(m.titre)}</b> ${m.faite ? '<span class="etat ok">Réussie</span>' : m.ouverte ? '' : '🔒'}</summary>
      <p>À maîtriser : <b>${esc(m.geste)}</b></p>
      ${m.ouverte ? `<ol>${m.consignes.map(c => `<li>${esc(c)}</li>`).join('')}</ol><p>Fichiers attendus : ${m.fichiers.map(f => `<code>${esc(f)}</code>`).join(', ')}</p>
        <p><label>Choisir mon dossier <input type="file" data-dossier="${m.jour}" webkitdirectory></label></p><ul data-res="${m.jour}"></ul>`
        : `<p class="doux">S’ouvre quand tu as validé le jour ${m.jour}.</p>`}</details>`).join('')}
    <p class="rangee"><button type="button" class="sec" data-github>Envoyer mes missions sur GitHub</button> <span data-lien></span></p>`;
  const premiere = $('[data-ouvrable]', vue);
  if (premiere) premiere.open = true;
  $$('[data-dossier]', vue).forEach(champ => {
    champ.onchange = async () => {
      const fichiers = {};
      // Le premier dossier du chemin est celui choisi : on l'enlève.
      for (const f of champ.files) {
        const chemin = f.webkitRelativePath.split('/').slice(1).join('/') || f.name;
        if (f.size > 40000 || /(^|\/)(\.|node_modules\/)/.test(chemin) || !/\.(html|css|js|py|sql|md|json|txt)$/i.test(chemin)) continue;
        fichiers[chemin] = await f.text();
      }
      try {
        const r = await api('missions/' + champ.dataset.dossier, { fichiers });
        $(`[data-res="${champ.dataset.dossier}"]`, vue).innerHTML = r.criteres.map(c => `<li>${c.ok ? '✅' : '❌'} ${esc(c.texte)}</li>`).join('');
        if (r.ok) toast('Mission réussie.');
      } catch (e) { fail(e); }
      champ.value = '';
    };
  });
  $('[data-github]', vue).onclick = async () => {
    try {
      const r = await api('github/envoyer/missions', {});
      $('[data-lien]', vue).innerHTML = `<a href="${esc(r.depot)}" target="_blank" rel="noopener">Voir le dépôt</a>`;
    } catch (e) { fail(e); }
  };
}
