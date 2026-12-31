// La Mémoire : fiches tirées des erreurs, révisions, bilan du jour et planches d'anatomie.
const Memoire = (() => {
  const GROUPES = { html: 'HTML', css: 'CSS', js: 'JavaScript', python: 'Python', sql: 'SQL', quiz: 'Quiz', consigne: 'Consigne', projet: 'Projet' };
  const date = iso => { const [a, m, j] = String(iso).split('-').map(Number); return new Date(a, m - 1, j).toLocaleDateString('fr', { day: 'numeric', month: 'long' }); };
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;

  /* ---------- planches d'un jour ---------- */
  // Chaque entrée du jour : { cle, partie, numero }.
  const duJour = jour => (JOURS_ANATOMIES[jour] || []).map((x, i) => {
    const [a, b] = x.split(':');
    return b ? { cle: b, partie: Number(a), numero: i + 1 } : { cle: a, partie: 0, numero: i + 1 };
  });
  // Les planches à poser sous la partie p d'un cours qui en compte n.
  const planchesPartie = (jour, p, n) => duJour(jour).filter(x => Math.min(x.partie, n - 1) === p).map(x => Anatomie.figure(x.cle, x.numero)).join('');
  const planchesJour = jour => duJour(jour).map(x => Anatomie.figure(x.cle, x.numero)).join('');

  function fenetrePlanches(jour) {
    const d = document.createElement('dialog');
    d.className = 'fenetre fenetre-planches';
    d.innerHTML = `<div>${planchesJour(jour)}</div><form method="dialog"><button class="sec">Fermer</button></form>`;
    document.body.append(d);
    d.addEventListener('close', () => d.remove());
    addEventListener('hashchange', () => d.close(), { once: true });
    d.showModal();
    Anatomie.brancher(d);
  }

  /* ---------- erreurs vues pendant la pratique ---------- */
  const envoyees = new Set();
  function signaler(jour, lang, message, ligne, extrait) {
    const cle = [S?.user?.id, jour, lang, message, extrait].join('|');
    if (!message || envoyees.has(cle) || envoyees.size > 200) return;
    envoyees.add(cle);
    api('memoire/erreur', { jour, lang, message: String(message).slice(-1500), ligne, extrait }).catch(() => envoyees.delete(cle));
  }

  // Rappel affiché avant de pratiquer.
  const rappels = liste => liste?.length ? `<section class="bloc rappel"><h3>Tes pièges à éviter</h3><ul>${liste.map(r => `<li><b>${esc(r.titre)}</b><span>${esc(r.retenir)}</span></li>`).join('')}</ul></section>` : '';

  /* ---------- une fiche ---------- */
  function exemple(f) {
    const e = f.exemple || {}, q = f.quiz;
    if (q) {
      return `<dl class="reponses">${q.choisi ? `<dt>Ta réponse</dt><dd class="ko">${esc(q.choisi)}</dd>` : ''}${q.bonne ? `<dt>La bonne réponse</dt><dd class="ok">${esc(q.bonne)}</dd>` : ''}</dl>`;
    }
    return `${e.message ? `<p class="message">${e.ligne ? `Ligne ${Number(e.ligne)} : ` : ''}${esc(e.message)}</p>` : ''}
      ${e.avant?.trim() ? `<p class="petit">Ton code</p><pre class="ex avant">${esc(e.avant)}</pre>` : ''}
      ${e.apres ? `<p class="petit">La correction</p><pre class="ex apres">${esc(e.apres)}</pre>` : ''}
      ${e.forme ? `<p class="petit">La forme à suivre</p><pre class="ex apres">${esc(e.forme)}</pre>` : ''}`;
  }
  const explication = f => `
    <h4>Pourquoi tu as eu cette difficulté</h4><p>${esc(f.pourquoi)}</p>
    <h4>Comment l’éviter</h4><p>${esc(f.eviter)}</p>
    <p class="retenir"><b>À retenir</b> ${esc(f.retenir)}</p>`;
  const etat = f => f.acquise ? '<em class="etat ok">Acquise</em>' : f.aRevoir ? '<em class="etat ko">À revoir aujourd’hui</em>'
    : `<em class="etat">${f.surmontee ? 'Surmontée · ' : ''}révision le ${date(f.prochaine)}</em>`;

  function fiche(f) {
    return `<details class="fiche g-${esc(f.groupe)}" data-id="${esc(f.id)}">
      <summary><span class="puce">${esc(GROUPES[f.groupe] || 'Code')}</span><b>${esc(f.titre)}</b>
        <small>${f.jours.length ? 'Jour ' + f.jours.map(Number).join(', ') + ' · ' : ''}${Number(f.fois)} fois ${etat(f)}</small></summary>
      <div class="dedans"></div></details>`;
  }
  // Le contenu n'est construit qu'à l'ouverture : la liste reste légère.
  function remplir(det, f) {
    const zone = $('.dedans', det);
    if (zone.childElementCount) return;
    zone.innerHTML = `${exemple(f)}${explication(f)}${Anatomie.figure(f.anatomie, 1)}
      <label class="ma-note">Avec mes mots : ce que je ferai la prochaine fois
        <textarea class="champ" rows="2" maxlength="400" placeholder="Écrire avec tes propres mots aide à retenir.">${esc(f.note)}</textarea></label>
      <button type="button" class="sec" data-note>Garder ma note</button>`;
    $('[data-note]', zone).onclick = async () => {
      try {
        f.note = $('textarea', zone).value.trim();
        await api('memoire/note', { id: f.id, note: f.note });
        toast('Note gardée.');
      } catch (e) { fail(e); }
    };
    Anatomie.brancher(zone);
  }
  function brancherFiches(racine, fiches, ouvrirPremiere) {
    $$('details.fiche', racine).forEach((det, i) => {
      const f = fiches.find(x => x.id === det.dataset.id);
      det.addEventListener('toggle', () => det.open && remplir(det, f));
      if (ouvrirPremiere && i === 0) { det.open = true; remplir(det, f); }
    });
  }

  /* ---------- aide-mémoire à garder ---------- */
  function telecharger(nom, titre, fiches, planches = []) {
    const planche = cle => {
      const a = ANATOMIES[cle];
      if (!a) return '';
      return `<h4>Anatomie : ${esc(a.t)}</h4>${a.c ? `<pre>${esc(a.c.replace(/[⟦⟧]/g, ''))}</pre>` : ''}<ol>${a.p.map(([n, r, c]) => `<li><b>${esc(n)}</b>${c ? ` <code>${esc(c)}</code>` : ''} : ${esc(r)}</li>`).join('')}</ol><p><b>À retenir :</b> ${esc(a.r)}</p>`;
    };
    const corps = fiches.map(f => `<section><h2>${esc(f.titre)}</h2>${exemple(f)}
      <p><b>Pourquoi :</b> ${esc(f.pourquoi)}</p><p><b>Comment l’éviter :</b> ${esc(f.eviter)}</p><p class="r"><b>À retenir :</b> ${esc(f.retenir)}</p>
      ${f.note ? `<p><b>Ma note :</b> ${esc(f.note)}</p>` : ''}${planche(f.anatomie)}</section>`).join('')
      + (planches.length ? `<section><h2>Les planches du jour</h2>${planches.map(planche).join('')}</section>` : '');
    const page = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(titre)}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px;color:#14213d}h1{font-size:24px}h2{font-size:19px;margin-top:0}h4{margin:14px 0 4px}section{border:1px solid #c9cede;border-radius:12px;padding:16px;margin:16px 0}pre{background:#f1f2f6;padding:10px;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere}.r{background:#fff4cc;padding:8px 10px;border-radius:8px}dt{font-weight:700}@media print{section{break-inside:avoid}}</style></head>
<body><h1>${esc(titre)}</h1><p>${esc(S.user.name)} · Code Master Academy · ${new Date().toLocaleDateString('fr')}</p>${corps || '<p>Rien à noter pour le moment.</p>'}</body></html>`;
    const lien = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([page], { type: 'text/html' })), download: nom });
    lien.click();
    setTimeout(() => URL.revokeObjectURL(lien.href), 5000);
  }

  /* ---------- bilan d'un jour validé ---------- */
  function bilan(zone, jour, fiches) {
    const planches = duJour(jour).map(x => x.cle);
    const points = [...new Set([...fiches.map(f => f.retenir), ...planches.map(c => ANATOMIES[c]?.r)].filter(Boolean))];
    zone.innerHTML = `<section class="bloc bilan">
      <h2>Ton bilan du jour ${Number(jour)}</h2>
      <p>${fiches.length ? `Tu as rencontré ${pluriel(fiches.length, 'difficulté')}, et tu as réussi. Voici ce qu’il faut garder pour ne pas les refaire.` : 'Aucune erreur enregistrée sur ce jour. Voici l’essentiel à garder.'}</p>
      <div class="a-retenir"><h3>${pluriel(points.length, 'point')} à retenir</h3><ul>${points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
      ${fiches.length ? `<h3>Tes fiches</h3><div class="fiches">${fiches.map(fiche).join('')}</div>` : planchesJour(jour)}
      <p class="rangee"><button type="button" data-garder>Enregistrer mon aide-mémoire</button><a class="btn sec" href="#memoire">Ouvrir ma Mémoire</a></p>
    </section>`;
    brancherFiches(zone, fiches, true);
    Anatomie.brancher(zone);
    $('[data-garder]', zone).onclick = () => telecharger(`aide-memoire-jour-${Number(jour)}.html`, `Aide-mémoire du jour ${Number(jour)}`, fiches, planches);
  }
  // Retrouver le bilan d'un jour déjà validé.
  async function bilanDuJour(zone, jour) {
    try { bilan(zone, jour, (await api('memoire/jour/' + jour)).fiches); } catch (e) { fail(e); }
  }

  /* ---------- la page « Mémoire » ---------- */
  async function page(onglet = 'fiches') {
    const id = renderId;
    app.innerHTML = '<p class="doux">Chargement de ta mémoire…</p>';
    const { fiches } = await api('memoire');
    if (id !== renderId) return;
    const aRevoir = fiches.filter(f => f.aRevoir), acquises = fiches.filter(f => f.acquise);
    app.innerHTML = `
      <header class="tete"><div><h1>Ta mémoire</h1><p class="doux">Tes erreurs, expliquées et gardées pour ne plus les refaire.</p></div></header>
      <div class="memoire-chiffres">
        <div><b>${fiches.length}</b><span>${fiches.length > 1 ? 'fiches' : 'fiche'}</span></div>
        <div class="${aRevoir.length ? 'urgent' : ''}"><b>${aRevoir.length}</b><span>à revoir aujourd’hui</span></div>
        <div><b>${acquises.length}</b><span>${acquises.length > 1 ? 'acquises' : 'acquise'}</span></div>
      </div>
      <div class="rangee onglets-memoire" role="tablist">${[['fiches', 'Mes fiches'], ['reviser', 'Réviser'], ['planches', 'Anatomies']].map(([k, n]) => `<button type="button" role="tab" data-onglet="${k}" aria-selected="${k === onglet}" class="${k === onglet ? '' : 'sec'}">${n}</button>`).join('')}</div>
      <div id="zone-memoire"></div>`;
    const zone = $('#zone-memoire');
    const montrer = k => {
      $$('[data-onglet]').forEach(b => { const actif = b.dataset.onglet === k; b.className = actif ? '' : 'sec'; b.setAttribute('aria-selected', actif); });
      ({ fiches: () => liste(zone, fiches), reviser: () => reviser(zone, fiches), planches: () => atlas(zone) })[k]();
    };
    $$('[data-onglet]').forEach(b => { b.onclick = () => montrer(b.dataset.onglet); });
    montrer(onglet);
  }

  function liste(zone, fiches) {
    if (!fiches.length) {
      zone.innerHTML = `<div class="bloc"><h3>Ta mémoire est encore vide</h3><p>Elle se remplit toute seule : une réponse de quiz fausse, une erreur dans ton code ou un point oublié à la vérification devient une fiche expliquée.</p><a class="btn" href="#cours">Continuer les leçons</a></div>`;
      return;
    }
    const groupes = [...new Set(fiches.map(f => f.groupe))];
    zone.innerHTML = `
      <div class="rangee filtres"><button type="button" data-g="" class="actif">Toutes</button>${groupes.map(g => `<button type="button" data-g="${esc(g)}">${esc(GROUPES[g] || g)}</button>`).join('')}</div>
      <div class="fiches"></div>
      <p class="rangee"><button type="button" class="sec" data-garder>Enregistrer tout mon aide-mémoire</button></p>`;
    const boite = $('.fiches', zone);
    const afficher = g => {
      const vues = fiches.filter(f => !g || f.groupe === g);
      boite.innerHTML = vues.map(fiche).join('');
      brancherFiches(boite, vues);
    };
    $$('[data-g]', zone).forEach(b => { b.onclick = () => { $$('[data-g]', zone).forEach(x => x.classList.toggle('actif', x === b)); afficher(b.dataset.g); }; });
    $('[data-garder]', zone).onclick = () => telecharger('mon-aide-memoire.html', 'Mon aide-mémoire', fiches);
    afficher('');
  }

  const question = f => f.quiz ? 'Quelle est la bonne réponse, et pourquoi ?'
    : f.groupe === 'consigne' ? 'Comment écris-tu ce point, sans regarder ?'
      : f.groupe === 'projet' ? 'Que doit faire ton projet pour remplir ce point ?'
        : 'Pourquoi cette erreur arrive-t-elle, et comment l’éviter ?';

  function reviser(zone, fiches) {
    const dues = fiches.filter(f => f.aRevoir), autres = fiches.filter(f => !f.acquise);
    if (!autres.length) {
      zone.innerHTML = `<div class="bloc"><h3>${fiches.length ? 'Tout est acquis, bravo' : 'Rien à réviser pour le moment'}</h3><p>Les fiches à revoir apparaîtront ici : le lendemain, puis après 3, 7, 14 et 30 jours.</p></div>`;
      return;
    }
    if (!dues.length) {
      zone.innerHTML = `<div class="bloc"><h3>Rien à revoir aujourd’hui</h3><p>Prochaine révision le ${date(autres.map(f => f.prochaine).sort()[0])}. Revoir un peu chaque jour fixe mieux que tout apprendre d’un coup.</p><button type="button" class="sec" data-libre>M’entraîner quand même</button></div>`;
      $('[data-libre]', zone).onclick = () => seance(zone, autres);
      return;
    }
    seance(zone, dues);
  }

  function seance(zone, paquet) {
    let k = 0, sues = 0;
    const suivante = () => {
      if (!zone.isConnected) return;
      if (k >= paquet.length) {
        zone.innerHTML = `<div class="bloc"><h3>Séance terminée</h3><p>${sues} sur ${paquet.length} retenue${sues > 1 ? 's' : ''}. Les autres reviennent demain.</p><button type="button" data-retour>Voir mes fiches</button></div>`;
        $('[data-retour]', zone).onclick = () => page('fiches');
        return;
      }
      const f = paquet[k], e = f.exemple || {};
      zone.innerHTML = `<section class="bloc carte-revision">
        <p class="doux petit">Fiche ${k + 1} sur ${paquet.length} · ${esc(GROUPES[f.groupe] || 'Code')}</p>
        <h3>${esc(f.titre)}</h3>
        ${e.message ? `<p class="message">${esc(e.message)}</p>` : ''}
        ${e.avant?.trim() ? `<pre class="ex avant">${esc(e.avant)}</pre>` : ''}
        <p class="la-question">${question(f)}</p>
        <p class="doux petit">Dis ta réponse à voix haute avant de regarder.</p>
        <p><button type="button" data-voir>Voir la réponse</button></p>
      </section>`;
      $('[data-voir]', zone).onclick = () => {
        const carte = $('.carte-revision', zone);
        $('[data-voir]', zone).parentElement.remove();
        carte.insertAdjacentHTML('beforeend', `${exemple(f)}${explication(f)}${f.note ? `<p class="petit"><b>Ta note :</b> ${esc(f.note)}</p>` : ''}${Anatomie.figure(f.anatomie, 1)}
          <p class="rangee"><button type="button" data-su="1">Je m’en souvenais</button><button type="button" class="sec" data-su="">Pas encore</button></p>`);
        Anatomie.brancher(carte);
        $$('[data-su]', carte).forEach(b => {
          b.onclick = async () => {
            $$('[data-su]', carte).forEach(x => { x.disabled = true; });
            try {
              const r = await api('memoire/revoir', { id: f.id, su: !!b.dataset.su });
              Object.assign(f, { niveau: r.niveau, prochaine: r.prochaine, aRevoir: false, acquise: r.niveau >= 5 });
              if (b.dataset.su) sues++;
              k++;
              suivante();
              scrollTo(0, 0);
            } catch (err) { fail(err); $$('[data-su]', carte).forEach(x => { x.disabled = false; }); }
          };
        });
      };
    };
    suivante();
  }

  // Toutes les planches des jours ouverts.
  function atlas(zone) {
    const jours = S.days.filter(d => d.open);
    const depart = jours.some(d => d.day === S.suite?.day) ? S.suite.day : jours.at(-1)?.day || 1;
    zone.innerHTML = `<label class="choix-jour">Les planches du jour
      <select>${jours.map(d => `<option value="${d.day}" ${d.day === depart ? 'selected' : ''}>Jour ${d.day} · ${esc(d.title)}</option>`).join('')}</select></label>
      <div class="atlas"></div>`;
    const choix = $('select', zone), boite = $('.atlas', zone);
    const afficher = () => { boite.innerHTML = planchesJour(Number(choix.value)); Anatomie.brancher(boite); };
    choix.onchange = afficher;
    afficher();
  }

  return { page, bilan, bilanDuJour, signaler, rappels, planchesPartie, fenetrePlanches };
})();
