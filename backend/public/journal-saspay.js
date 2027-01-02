/* Page Paiements : ce que SasPay a envoyé au site, et le résultat. */
(() => {
  let occupe = false;
  const ajouter = async () => {
    const formulaire = document.getElementById('sp-liens');
    if (occupe || !formulaire || document.getElementById('sp-journal')) return;
    occupe = true;
    const bloc = document.createElement('section');
    bloc.className = 'bloc';
    bloc.id = 'sp-journal';
    bloc.innerHTML = '<h2>Derniers messages reçus de SasPay</h2><ul></ul><button type="button" class="sec">Actualiser</button>';
    formulaire.closest('section').before(bloc);
    const remplir = async () => {
      const liste = bloc.querySelector('ul');
      try {
        const messages = await api('admin/saspay-journal');
        const lignes = messages.map(m => `${new Date(m.quand).toLocaleString('fr')} : ${m.resultat}`);
        liste.replaceChildren(...(lignes.length ? lignes : ['Aucun message reçu : SasPay n’appelle pas cette adresse. Vérifie l’adresse du webhook dans SasPay.'])
          .map(texte => Object.assign(document.createElement('li'), { textContent: texte })));
      } catch (e) { liste.textContent = e.message; }
    };
    bloc.querySelector('button').onclick = remplir;
    await remplir();
    occupe = false;
  };
  new MutationObserver(ajouter).observe(document.body, { childList: true, subtree: true });
})();
