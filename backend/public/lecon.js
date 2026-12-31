// Une leçon en trois écrans, ouverts dans l'ordre : Cours, Pratique, Vérification.

/* ---------- rapport de vérification ---------- */
const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const attendre = ms => new Promise(r => setTimeout(r, calme() ? 0 : ms));

function ligneCritere(c, corriger) {
  const li = document.createElement('li');
  li.className = c.ok ? 'ok' : 'ko';
  li.innerHTML = `<i aria-hidden="true">${c.ok ? '✓' : '✗'}</i><div><b>${esc(c.titre)}</b>${c.ok ? '' : `
    ${c.ligne ? `<p class="petit doux">${esc(c.ou || 'Ligne ' + c.ligne)}</p>` : ''}
    ${c.avant !== undefined && c.avant.trim() ? `<p class="petit">Ton code</p><pre class="ex avant">${esc(c.avant)}</pre>` : ''}
    ${c.apres ? `<p class="petit">Correction proposée</p><pre class="ex apres">${esc(c.apres)}</pre>` : ''}
    ${c.conseil ? `<p class="petit">${esc(c.conseil)}</p>` : ''}
    ${c.forme ? `<p class="petit">La forme à suivre, à adapter</p><pre class="ex apres">${esc(c.forme)}</pre>` : ''}
    ${corriger && c.ligne ? '<button type="button" class="sec">Corriger cette ligne</button>' : ''}`}</div>`;
  const b = li.querySelector('button');
  if (b) b.onclick = () => corriger(c.ligne, c.fichier);
  return li;
}

async function montrerRapport(zone, rapport, { corriger, attente } = {}) {
  zone.innerHTML = `<div class="rapport">
    <div class="anneau"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="arc" cx="60" cy="60" r="52" pathLength="100"/></svg><b>0%</b></div>
    <h2 aria-live="polite">${attente || 'Vérification en cours…'}</h2>
    <ul class="criteres"></ul></div>`;
  const boite = $('.rapport', zone), liste = $('.criteres', zone), arc = $('.arc', zone), chiffre = $('.anneau b', zone);
  let reussis = 0;
  for (const c of rapport.criteres) {
    await attendre(420);
    if (!boite.isConnected) return;
    liste.append(ligneCritere(c, corriger));
    if (c.ok) reussis++; else boite.classList.add('ko');
    const part = Math.round(100 * reussis / rapport.criteres.length);
    arc.style.strokeDasharray = `${part} 100`;
    chiffre.textContent = part + '%';
  }
  await attendre(300);
  if (!boite.isConnected) return;
  boite.classList.add(rapport.ok ? 'reussi' : 'echec');
  const n = rapport.criteres.filter(c => !c.ok).length;
  $('h2', boite).textContent = rapport.ok ? 'Code validé' : `Pas encore : ${n} point${n > 1 ? 's' : ''} à corriger`;
  if (rapport.ok) chiffre.textContent = '✓';
  if (rapport.sortie?.length) boite.insertAdjacentHTML('beforeend', `<div class="sortie"><p class="petit doux">Ce que ton code a affiché</p><pre class="ex">${esc(rapport.sortie.join('\n'))}</pre></div>`);
}

function rapportEnFenetre(rapport) {
  const d = document.createElement('dialog');
  d.className = 'fenetre';
  d.innerHTML = '<div></div><form method="dialog"><button class="sec">Fermer</button></form>';
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  addEventListener('hashchange', () => d.close(), { once: true });
  d.showModal();
  return montrerRapport($('div', d), rapport).then(() => {
    if (rapport.ok && rapport.bilan && d.isConnected) $('div', d).append(memoBilan(rapport.bilan));
  });
}

/* ---------- la leçon ---------- */
async function cours(n, id) {
  app.innerHTML = '<p class="doux">Chargement de la leçon…</p>';
  let d;
  try { d = await api('days/' + n); } catch (e) {
    app.innerHTML = `<div class="bloc"><h2>Leçon verrouillée ou indisponible</h2><p>${esc(e.message)}</p><a class="btn" href="#tableau">Retour à la vue d’ensemble</a></div>`;
    return;
  }
  if (id !== renderId) return;
  const etape = d.etape;
  const ouvert = i => i === 0 || (i === 1 && etape.quiz) || (i === 2 && etape.pratique);
  const brouillon = `jour${d.day}`;
  let editeur;

  app.innerHTML = `
  <header class="tete">
    <div><h1>${esc(d.title)}</h1><p class="doux">Jour ${d.day} sur 90, ${esc(d.phase)} ${d.done ? '<span class="etat ok">Validé</span>' : ''}</p></div>
    <ol class="parcours" aria-label="Étapes de la leçon"></ol>
  </header>
  <div id="scene"></div>`;
  const scene = $('#scene'), barre = $('.parcours');

  function etapes(i) {
    barre.innerHTML = ['Cours', 'Pratique', 'Vérification'].map((nom, j) => {
      const fait = d.done || [etape.quiz, etape.pratique, false][j];
      return `<li><button type="button" class="${j === i ? 'actif' : ''} ${fait ? 'fait' : ''}" ${ouvert(j) ? '' : 'data-verrou'} ${j === i ? 'aria-current="step"' : ''}><i>${fait ? '✓' : ouvert(j) ? j + 1 : '🔒'}</i>${nom}</button></li>`;
    }).join('');
    $$('button', barre).forEach((b, j) => { b.onclick = () => aller(j); });
  }
  function aller(i) {
    if (!ouvert(i)) return toast(i === 1 ? 'Termine d’abord le cours et son quiz.' : 'Termine d’abord la pratique.', true);
    etapes(i);
    scrollTo(0, 0);
    [ecranCours, ecranPratique, ecranVerification][i]();
  }

  /* 1. Cours : une partie à la fois */
  function ecranCours() {
    const parties = d.detailed ? d.sections.map(([titre, texte]) => ({ titre, html: md(texte) }))
      : [{ titre: 'L’essentiel', html: md(d.explain) + '<p class="doux petit">Le cours détaillé de ce jour n’est pas encore publié.</p>' }];
    if (d.detailed && d.errors?.length) {
      parties.push({ titre: 'Lire les erreurs', html: d.errors.map(([sign, cause, fix]) => `<div class="erreur"><b>${esc(sign)}</b><div>${md(cause)}<p><b>Pour corriger :</b></p>${md(fix)}</div></div>`).join('') });
    }
    const total = parties.length + 1; // + le quiz
    let p = d.done ? 0 : Math.min(etape.lu, parties.length);

    const dessiner = () => {
      const lues = etape.quiz ? total : etape.lu;
      const quiz = p === parties.length;
      scene.innerHTML = `
      <div class="lecture">
        <nav class="sommaire" aria-label="Parties du cours">
          <p class="doux petit">${lues} sur ${total} terminées</p>
          <div class="jauge"><span style="width:${100 * lues / total}%"></span></div>
          ${[...parties.map(x => x.titre), 'Quiz de compréhension'].map((t, i) => {
            const libre = etape.quiz || i <= etape.lu;
            return `<button type="button" data-p="${i}" class="${i === p ? 'actif' : ''} ${i < lues ? 'fait' : ''}" ${libre ? '' : 'disabled'}><i>${i < lues ? '✓' : libre ? i + 1 : '🔒'}</i><span>${esc(t)}</span></button>`;
          }).join('')}
          <a class="an-lien" href="#anatomies/${d.day}">${aPremium(d.day) ? '' : '🔒 '}Anatomie de cette leçon</a>
        </nav>
        <div class="cours">
          ${p === 0 ? `<div class="avis"><b>À la fin de cette leçon :</b> ${esc(d.goal)}</div>` : ''}
          ${quiz ? `<section class="bloc"><h2>Vérifie que tu as compris</h2>
              <form id="quiz">
                ${d.questions.map(([question, choices], i) => `<fieldset class="question ${etape.quiz ? 'ok' : ''}" ${etape.quiz ? 'disabled' : ''}><legend>${i + 1}. ${esc(question)}</legend>${choices.map((c, j) => `<label><input type="radio" name="q${i}" value="${j}" ${etape.quiz && d.bonnes?.[i] === j ? 'checked' : ''} required>${esc(c)}</label>`).join('')}</fieldset>`).join('')}
                <p class="avis ko" hidden></p>
                ${etape.quiz ? '' : '<button>Vérifier mes réponses</button>'}
              </form>
              ${etape.quiz ? `<div class="avis ok">${d.done ? 'Jour déjà validé' : 'Cours terminé, quiz réussi'}. Les bonnes réponses sont cochées.</div><p class="rangee"><button type="button" data-pratique>Passer à la pratique →</button>${d.detailed ? '<button type="button" class="sec" data-resume>Garder le résumé</button>' : ''}</p>` : ''}
            </section>`
            : `<section class="bloc"><h2>${esc(parties[p].titre)}</h2>${parties[p].html}</section>
            <p class="rangee fin">${p > 0 ? '<button type="button" class="sec" data-avant>← Précédent</button>' : ''}<button type="button" data-apres>${p < etape.lu || etape.quiz ? 'Suivant →' : 'J’ai compris, continuer →'}</button></p>`}
        </div>
      </div>`;
      $$('[data-p]', scene).forEach(b => { b.onclick = () => { p = Number(b.dataset.p); dessiner(); }; });
      const avant = $('[data-avant]', scene), apres = $('[data-apres]', scene);
      if (avant) avant.onclick = () => { p--; dessiner(); scrollTo(0, 0); };
      if (apres) apres.onclick = async () => {
        apres.disabled = true;
        try {
          if (p >= etape.lu && !etape.quiz) Object.assign(etape, await api(`days/${d.day}/lu`, { partie: p + 1 }));
          p++; dessiner(); scrollTo(0, 0);
        } catch (e) { apres.disabled = false; fail(e); }
      };
      const form = $('#quiz', scene);
      // Une réponse modifiée n'est plus vérifiée : elle perd sa couleur verte ou rouge.
      if (form) form.onchange = e => { e.target.closest('fieldset').className = 'question'; };
      if (form) form.onsubmit = async e => {
        e.preventDefault();
        const answers = d.questions.map((_, i) => Number($(`[name=q${i}]:checked`, form)?.value ?? -1));
        try {
          const r = await api(`days/${d.day}/quiz`, { answers });
          $$('fieldset', form).forEach((f, i) => { f.className = 'question ' + (r.faux.includes(i) ? 'ko' : 'ok'); });
          if (!r.ok) {
            const avis = $('.avis', form);
            avis.textContent = `Quiz non validé : ${r.faux.length} réponse(s) fausse(s), en rouge. La pratique reste verrouillée. Relis le cours avec le sommaire, puis réessaie.`;
            avis.hidden = false;
            return;
          }
          etape.quiz = true;
          d.bonnes = answers;
          aller(0);
          p = parties.length; dessiner();
        } catch (err) { fail(err); }
      };
      const go = $('[data-pratique]', scene);
      if (go) go.onclick = () => aller(1);
      const resume = $('[data-resume]', scene);
      if (resume) resume.onclick = () => {
        const texte = [d.title, '', ...d.sections.map(([t, x]) => `■ ${t}\n${x.replace(/```[\s\S]*?```/g, '').replace(/\*\*|`/g, '').trim()}\n`)].join('\n');
        Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([texte], { type: 'text/plain' })), download: 'resume.txt' }).click();
      };
    };
    dessiner();
  }

  /* 2. Pratique : rien que l'espace de travail */
  function ecranPratique() {
    const cleEtapes = `pas:${S.user.id}:${d.day}`;
    const pas = d.steps || [];
    let k = Math.min(Number(store.get(cleEtapes) || 0), pas.length);
    scene.innerHTML = `
    <div class="pratique">
      <aside class="consigne">
        <section class="bloc"><h3>Ta mission</h3>${md(d.exercise)}${d.checks ? `<p class="petit doux">Ton code devra :</p><ul class="objectifs">${d.checks.map(c => `<li>${esc(c[0])}</li>`).join('')}</ul>` : ''}
          ${d.fichiersRequis ? `<p class="petit doux">Ton dossier doit contenir : ${d.fichiersRequis.map(esc).join(', ')}.</p>` : ''}</section>
        ${pas.length ? '<section class="bloc" id="guide"></section>' : ''}
        <section class="bloc" id="rappels" hidden></section>
      </aside>
      <div class="etabli"><div id="editeur"></div>
        <p class="fin"><button type="button" id="fini">J’ai terminé, vérifier mon code →</button></p></div>
    </div>`;
    const guide = () => {
      const zone = $('#guide');
      if (!zone) return;
      zone.innerHTML = `<h3>Pratique guidée</h3>
        <div class="points">${pas.map((_, i) => `<i class="${i < k ? 'fait' : i === k ? 'actif' : ''}"></i>`).join('')}</div>
        ${k < pas.length ? `<p class="petit doux">Étape ${k + 1} sur ${pas.length}</p><div class="pas">${md(pas[k])}</div>` : '<div class="avis ok">Toutes les étapes sont faites. Termine maintenant ta mission.</div>'}
        <p class="rangee">${k > 0 ? '<button type="button" class="sec" data-moins>← Revoir</button>' : ''}${k < pas.length ? '<button type="button" class="sec" data-plus>Étape réussie ✓</button>' : ''}</p>`;
      const moins = $('[data-moins]', zone), plus = $('[data-plus]', zone);
      if (moins) moins.onclick = () => { k--; store.set(cleEtapes, k); guide(); };
      if (plus) plus.onclick = () => { k++; store.set(cleEtapes, k); guide(); };
    };
    guide();
    memoRappels(d.day, $('#rappels'));
    editeur = studio($('#editeur'), { code: d.saved || d.code, draftKey: brouillon, lang: d.lang, donnees: d.donnees, onValider: () => $('#fini')?.click() });
    $('#fini').onclick = async () => {
      try {
        const code = editeur.value;
        if (!code) return toast(`Crée d’abord un fichier ${Fichiers.ENTREES[d.lang]}.`, true);
        await api(`days/${d.day}/pratique`, { code });
        etape.pratique = true;
        aller(2);
      } catch (e) { fail(e); }
    };
  }

  /* 3. Vérification : un bouton, puis le résultat */
  function ecranVerification() {
    scene.innerHTML = `
    <div class="verification">
      <div id="resultat"><div class="depart"><div class="bouclier" aria-hidden="true">&lt;/&gt;</div>
        <h2>${d.done ? 'Jour déjà validé' : 'Prêt pour la vérification ?'}</h2>
        <p class="doux">La vérification est automatique et t’indique quoi corriger.</p></div></div>
      <p class="actions"><button type="button" id="valider" class="grand-bouton">Valider mon code</button></p>
      <div id="bilan">${d.done ? '<p><button type="button" class="sec" data-bilan>Voir mon bilan et mes fiches</button></p>' : ''}</div>
    </div>`;
    const voirBilan = $('[data-bilan]');
    if (voirBilan) voirBilan.onclick = async () => {
      voirBilan.disabled = true;
      try { const b = await api('memoire/bilan/jour-' + d.day); $('#bilan').replaceChildren(memoBilan(b)); } catch (e) { voirBilan.disabled = false; fail(e); }
    };
    const corriger = (ligne, fichier) => { aller(1); editeur.allerLigne(ligne, fichier); };
    const bouton = $('#valider'), actions = $('.actions'), zone = $('#resultat');
    bouton.onclick = async () => {
      bouton.disabled = true;
      $('#bilan').replaceChildren();
      zone.innerHTML = '<div class="analyse"><div class="rotation"></div><h2>Analyse de ton code…</h2></div>';
      try {
        const espace = await chargerEspace(brouillon, d.saved || d.code, d.lang);
        const build = Fichiers.construire(espace, d.lang, espace.actif || '');
        if (!build) throw new Error(`Aucun fichier ${Fichiers.ENTREES[d.lang]} dans ton espace.`);
        let rapport, execution;
        if (d.lang === 'python' || d.lang === 'sql') execution = await executerHorsPage(d.lang, build.source, d.donnees, { fichiers: build.tous, chemin: build.chemin });
        if (execution?.err && !execution.indisponible) {
          api('memoire/execution/' + d.day, { message: erreurCourte(execution) }).catch(() => {});
          rapport = { ok: false, criteres: [{ titre: 'Ton code s’arrête sur une erreur', ok: false, conseil: erreurCourte(execution) }] };
        } else {
          rapport = situer(await api(`days/${d.day}`, { code: build.code, fichiers: build.fichiers }), build);
          if (execution && !execution.indisponible) {
            rapport.criteres.unshift({ titre: 'Le code s’exécute sans erreur', ok: true });
            rapport.sortie = execution.out ? execution.out.split('\n') : [];
          }
        }
        if (!bouton.isConnected) { if (rapport.ok) actualiser(); return; }
        await montrerRapport(zone, rapport, { corriger });
        if (!bouton.isConnected) return;
        if (rapport.ok) {
          const nouveau = !d.done;
          d.done = true;
          etapes(2);
          S = await api('me');
          coque('cours');
          const suivant = S.days.find(x => x.day === d.day + 1);
          actions.innerHTML = `${nouveau ? `<span class="badge-gagne">J${d.day}</span><b>Badge obtenu. Tu as ${S.badges} badge${S.badges > 1 ? 's' : ''}.</b>` : ''}
            ${suivant?.open ? `<a class="btn grand-bouton" href="#cours/${suivant.day}">Jour suivant →</a>` : '<a class="btn grand-bouton" href="#tableau">Vue d’ensemble</a>'}`;
          if (rapport.bilan && $('#bilan')) $('#bilan').replaceChildren(memoBilan(rapport.bilan));
        } else {
          actions.innerHTML = '<button type="button" class="grand-bouton" data-retour>← Retourner corriger</button>';
          $('[data-retour]', actions).onclick = () => aller(1);
        }
      } catch (e) {
        zone.innerHTML = `<div class="avis ko">${esc(e.message)}</div>`;
        bouton.disabled = false;
      }
    };
  }

  aller(d.done ? 0 : etape.pratique ? 2 : etape.quiz ? 1 : 0);
}
