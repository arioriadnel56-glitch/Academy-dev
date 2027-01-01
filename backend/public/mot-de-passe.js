/* Chaque mot de passe peut être affiché ; un nouveau mot de passe doit être confirmé. */
(() => {
  const bouton = champs => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sec voir-mdp';
    b.style.cssText = 'align-self:flex-start;margin:4px 0 10px;padding:6px 12px;font-size:13px';
    const ecrire = visible => { b.textContent = visible ? '🙈 Masquer' : '👁 Afficher'; b.setAttribute('aria-pressed', visible); };
    ecrire(false);
    b.onclick = () => {
      const visible = champs[0].type === 'password';
      champs.forEach(c => { c.type = visible ? 'text' : 'password'; });
      ecrire(visible);
    };
    return b;
  };

  const preparer = champ => {
    champ.dataset.mdp = '1';
    champ.autocapitalize = 'off';
    champ.spellcheck = false;
    const label = champ.closest('label');
    if (!label) return;
    if (champ.autocomplete !== 'new-password') return label.after(bouton([champ]));

    const bloc = document.createElement('label');
    bloc.textContent = 'Confirme le mot de passe';
    const copie = champ.cloneNode();
    copie.removeAttribute('name');
    copie.removeAttribute('id');
    const avis = document.createElement('small');
    avis.setAttribute('aria-live', 'polite');
    bloc.append(copie, avis);
    const comparer = () => {
      const pareil = copie.value === champ.value;
      copie.setCustomValidity(pareil ? '' : 'Les deux mots de passe ne sont pas identiques.');
      avis.textContent = !copie.value ? '' : pareil ? '✅ Les mots de passe sont identiques' : '❌ Les mots de passe sont différents';
    };
    champ.addEventListener('input', comparer);
    copie.addEventListener('input', comparer);
    label.after(bloc);
    bloc.after(bouton([champ, copie]));
  };

  const chercher = () => document.querySelectorAll('input[type=password][autocomplete$=password]:not([data-mdp])').forEach(preparer);
  new MutationObserver(chercher).observe(document.body, { childList: true, subtree: true });
  chercher();
})();
