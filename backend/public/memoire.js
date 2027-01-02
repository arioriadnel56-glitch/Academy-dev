// La mémoire des erreurs : un carnet de fiches, la révision à intervalles et le bilan après validation.

const memoNom = source => source.startsWith('jour-') ? `Jour ${source.slice(5)}` : `Projet « ${S.projectsList[source.slice(7)] || source.slice(7)} »`;
const memoAdresse = source => source.startsWith('jour-') ? '#cours/' + source.slice(5) : source === 'projet-carte-membre' ? '#atelier' : '#projets';
const pluriel = (n, mot, fin = 's') => `${n} ${mot}${n > 1 ? fin : ''}`;

// Le contenu d'une fiche : pourquoi on bloque, la règle, avant et après, le réflexe.
function memoCorps(f) {
  // Pour un quiz, ce qu'il faut retenir est la bonne réponse elle-même.
  const coeur = f.genre === 'quiz' ? `
    <h4>À retenir</h4><p class="me-regle">${esc(f.apres)}</p>
    ${f.avant ? `<p class="me-faux">${esc(f.avant)}</p>` : ''}
    <h4>Pour que ça reste</h4><p>${esc(f.regle)}</p>` : `
    <h4>La règle à retenir</h4><p class="me-regle">${esc(f.regle)}</p>
    ${f.avant ? `<h4>Ton code</h4><pre class="ex avant">${esc(f.avant)}</pre>` : ''}
    ${f.apres ? `<h4>La forme juste</h4><pre class="ex apres">${esc(f.apres)}</pre>` : ''}
    ${f.conseil ? `<p class="petit">${esc(f.conseil)}</p>` : ''}`;
  return `
    <h4>Pourquoi tu as bloqué</h4><p>${esc(f.pourquoi)}</p>
    ${f.genre === 'erreur' && f.message ? `<p class="petit doux">La vérification t’avait dit : « ${esc(f.message)} »</p>` : ''}
    ${coeur}
    <h4>Ton réflexe avant de vérifier</h4><p>${esc(f.reflexe)}</p>
    <p class="me-astuce">💡 ${esc(f.astuce)}</p>`;
}

// Un fichier à garder : il s'ouvre hors connexion et s'imprime (ou s'enregistre en PDF).
function memoTelecharger(fiches, titre, fichier) {
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(titre)}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px;color:#111}h1{font-size:24px}h2{font-size:19px;margin:0 0 6px}h4{margin:14px 0 2px;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#47554f}p{margin:0 0 8px}article{border:1px solid #ccd5d1;border-radius:12px;padding:18px;margin:0 0 16px;break-inside:avoid}pre{background:#f3f6f4;border-radius:8px;padding:10px;white-space:pre-wrap;overflow-wrap:anywhere}.me-regle{font-weight:700}.me-note{border-left:4px solid #8b6cf6;padding-left:10px}@media print{button{display:none}}</style></head><body>
<h1>${esc(titre)}</h1><p>${esc(S.user.name)} · ${new Date().toLocaleDateString('fr')} · Code Master Academy</p>
<p><button onclick="print()">Imprimer ou enregistrer en PDF</button></p>
${fiches.map(f => `<article><h2>${esc(f.titre)}</h2>${memoCorps(f)}${f.note ? `<h4>Avec mes mots</h4><p class="me-note">${esc(f.note)}</p>` : ''}</article>`).join('')}
</body></html>`;
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([html], { type: 'text/html' })), download: fichier });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------- la révision : on cherche la réponse avant de retourner la carte ---------- */
function memoReviser(fiches) {
  const d = document.createElement('dialog');
  d.className = 'fenetre me-revision';
  let i = 0, sues = 0;
  const recto = () => {
    const f = fiches[i];
    if (!f) {
      d.innerHTML = `<h2>Révision terminée</h2><p>Tu savais ${pluriel(sues, 'fiche')} sur ${fiches.length}.</p>
        <p class="doux">Les fiches sues reviendront plus tard, à des intervalles de plus en plus longs. Les autres reviennent demain.</p>
        <div class="rangee"><button type="button" data-stop>Fermer</button></div>`;
    } else {
      d.innerHTML = `<p class="doux petit">Fiche ${i + 1} sur ${fiches.length}</p><h2>${esc(f.titre)}</h2>
        ${f.genre === 'quiz' ? '<p>Quelle est la bonne réponse, et pourquoi ?</p>' : '<p>Quelle est la règle ? Et ton réflexe avant de vérifier ?</p>'}
        ${f.avant && f.genre !== 'quiz' ? `<pre class="ex avant">${esc(f.avant)}</pre>` : ''}
        <p class="doux petit">Réponds d’abord dans ta tête, puis retourne la carte.</p>
        <div class="rangee"><button type="button" data-voir>Retourner la carte</button><button type="button" class="sec" data-stop>Arrêter</button></div>`;
      $('[data-voir]', d).onclick = verso;
    }
    $('[data-stop]', d).onclick = () => d.close();
  };
  const verso = () => {
    const f = fiches[i];
    d.innerHTML = `<p class="doux petit">Fiche ${i + 1} sur ${fiches.length}</p><h2>${esc(f.titre)}</h2>${memoCorps(f)}
      ${f.note ? `<h4>Avec mes mots</h4><p>${esc(f.note)}</p>` : ''}
      <div class="rangee me-choix"><button type="button" data-su="1">Je le savais</button><button type="button" class="sec" data-su="0">À revoir</button></div>`;
    d.scrollTop = 0;
    $$('[data-su]', d).forEach(b => {
      b.onclick = async () => {
        $$('[data-su]', d).forEach(x => { x.disabled = true; });
        const su = b.dataset.su === '1';
        try { await api('memoire/revision', { cle: f.cle, su }); } catch (e) { fail(e); }
        if (su) sues++;
        i++;
        recto();
      };
    });
  };
  document.body.append(d);
  d.addEventListener('close', () => { d.remove(); if (location.hash === '#memoire') render(); });
  addEventListener('hashchange', () => d.close(), { once: true });
  recto();
  d.showModal();
}

/* ---------- le carnet ---------- */
async function pageMemoire(id) {
  app.innerHTML = '<p class="doux">Ouverture de ta mémoire…</p>';
  const m = await api('memoire');
  if (id !== renderId) return;
  const dues = m.fiches.filter(f => f.aReviser);
  app.innerHTML = `
  <header class="tete"><div><h1>Ma mémoire</h1>
    <p class="doux">Chaque erreur devient une fiche : pourquoi tu as bloqué, la règle, et le réflexe pour ne plus la refaire.</p></div></header>
  ${m.enAttente.length ? `<div class="avis">Des fiches t’attendent ailleurs : ${m.enAttente.map(a => `<a href="${memoAdresse(a.source)}">${esc(memoNom(a.source))}</a> (${pluriel(a.n, 'difficulté')})`).join(', ')}. Elles s’ouvrent quand le travail est validé.</div>` : ''}
  ${!m.fiches.length ? `<div class="bloc ferme"><div class="bouclier" aria-hidden="true">&lt;/&gt;</div><h2>Pas encore de fiche</h2>
      <p class="doux">Quand tu valides un travail sur lequel tu as buté (quiz ou vérification), tes fiches arrivent ici.</p>
      <p><a class="btn" href="#tableau">Continuer les leçons</a></p></div>` : `
  <div class="me-chiffres">
    <div class="tuile vert"><span>À réviser aujourd’hui</span><b>${m.aReviser}</b></div>
    <div class="tuile violet"><span>Fiches</span><b>${m.fiches.length}</b></div>
    <div class="tuile nuit"><span>Maîtrisées</span><b>${m.maitrisees}</b></div>
  </div>
  <p class="rangee">
    ${dues.length ? `<button type="button" data-reviser>Réviser maintenant (${dues.length})</button>` : '<span class="etat ok">Rien à réviser aujourd’hui</span>'}
    <button type="button" class="sec" data-carnet>Garder mon carnet</button>
  </p>
  ${m.fiches.map((f, i) => `
    <details class="bloc me-fiche" data-i="${i}">
      <summary>
        <span class="me-titre">${esc(f.titre)}</span>
        <span class="me-meta">${f.maitrisee ? '<span class="etat ok">Maîtrisée</span>' : f.aReviser ? '<span class="etat ko">À réviser</span>' : ''}
          <small>${f.sources.map(memoNom).map(esc).join(', ')} · ${f.fois > 1 ? `vu ${f.fois} fois` : 'vu 1 fois'}</small></span>
      </summary>
      ${f.genre !== 'quiz' && f.piege !== f.titre ? `<p class="doux petit">${esc(f.piege)}</p>` : ''}
      ${memoCorps(f)}
      <label>Avec mes mots <small class="doux">(réécrire la règle aide à la retenir)</small>
        <textarea class="champ" rows="2" maxlength="500">${esc(f.note)}</textarea></label>
      <p class="rangee"><button type="button" class="sec" data-noter>Enregistrer ma phrase</button>
        <a class="btn sec" href="${memoAdresse(f.sources.at(-1))}">Revoir le travail</a></p>
    </details>`).join('')}`}`;

  const reviser = $('[data-reviser]');
  if (reviser) reviser.onclick = () => memoReviser(dues);
  const carnet = $('[data-carnet]');
  if (carnet) carnet.onclick = () => memoTelecharger(m.fiches, 'Mon carnet : ce que je ne veux plus oublier', 'mon-carnet-memoire.html');
  $$('.me-fiche').forEach(d => {
    const f = m.fiches[Number(d.dataset.i)];
    $('[data-noter]', d).onclick = async () => {
      try {
        const note = $('textarea', d).value;
        await api('memoire/note', { cle: f.cle, note });
        f.note = note;
        toast('Ta phrase est enregistrée sur la fiche.');
      } catch (e) { fail(e); }
    };
  });
}

/* ---------- le bilan, juste après la validation ---------- */
function memoBilan(b) {
  const zone = document.createElement('section');
  zone.className = 'bloc me-bilan';
  const jour = b.source.startsWith('jour-') ? Number(b.source.slice(5)) : null;
  const phrase = b.essais ? `Validé après ${pluriel(b.essais, 'vérification')} ratée${b.essais > 1 ? 's' : ''}. Voici ce qu’il faut garder.`
    : b.fiches.length ? 'Validé. Voici les points sur lesquels tu as hésité.'
      : 'Du premier coup, bravo.' + (b.pieges.length ? ' Garde quand même en tête les pièges classiques de cette leçon.' : '');
  zone.innerHTML = `<h2>Ton bilan</h2><p>${phrase}</p>
    ${b.fiches.map((f, i) => `<details class="me-fiche" ${i ? '' : 'open'}><summary><span class="me-titre">${esc(f.titre)}</span><span class="me-meta"><small>${pluriel(f.ici, 'fois', '')}</small></span></summary>${memoCorps(f)}</details>`).join('')}
    ${b.pieges.map(p => `<div class="erreur"><b>${esc(p.signe)}</b><div>${md(p.cause)}<p><b>Pour corriger :</b></p>${md(p.correction)}</div></div>`).join('')}
    <p class="rangee">
      ${b.fiches.length ? '<button type="button" data-garder>Garder ma fiche</button><a class="btn sec" href="#memoire">Toute ma mémoire</a>' : ''}
    </p>`;
  const garder = $('[data-garder]', zone);
  if (garder) garder.onclick = () => memoTelecharger(b.fiches, 'À retenir : ' + (b.titre || memoNom(b.source)), `a-retenir-${b.source}.html`);
  return zone;
}

// Pendant la pratique : les erreurs à ne pas refaire dans ce langage.
async function memoRappels(jour, zone) {
  const liste = await api('memoire/rappels/' + jour).catch(() => []);
  if (!liste.length || !zone.isConnected) return;
  zone.hidden = false;
  zone.innerHTML = `<h3>À ne pas refaire</h3>${liste.map(r => `<div class="me-rappel"><b>${esc(r.titre)}</b><p>${esc(r.regle)}</p><small>Avant de vérifier : ${esc(r.reflexe)}</small></div>`).join('')}`;
}

// Sur la vue d'ensemble, quand des fiches sont à revoir.
const memoAlerte = () => S.aReviser ? `<section class="bloc me-alerte">
  <div><h2>${pluriel(S.aReviser, 'fiche')} à réviser</h2><p class="doux">Deux minutes pour ne pas refaire les mêmes erreurs.</p></div>
  <a class="btn" href="#memoire">Réviser</a></section>` : '';

/* ---------- ce que les leçons et le menu utilisent ---------- */
const offreAnatomie = niveau => {
  const o = S.offres?.premium?.find(x => x.niveau === niveau);
  const general = S.offrePremium;
  if (general) return `<p class="doux">🔒 Les anatomies sont réservées aux membres premium.</p><p><button type="button" data-premium>Passer premium (${esc(general.prix)})</button></p>`;
  return `<p class="doux">🔒 Les anatomies sont réservées aux membres premium.</p>${o?.lien ? `<p><button type="button" data-abonner="${niveau}">Prendre le premium du niveau ${niveau}</button></p>` : ''}`;
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-abonner]');
  if (b) abonnement(S.offres.premium.find(x => x.niveau === Number(b.dataset.abonner)));
  if (e.target.closest('[data-premium]')) premiumSasPay();
});
const Memoire = (() => {
  // Les planches d'une leçon, écrites « partie:clé » dans anatomies.js.
  const planches = jour => (JOURS_ANATOMIES[jour] || []).map(x => x.split(':'));
  // Les anatomies sont réservées aux membres premium.
  const niveauDu = jour => [...new Set(S.days.map(d => d.phase))].indexOf(S.days.find(d => d.day === Number(jour))?.phase) + 1;
  const figures = (liste, jour) => !liste.length ? ''
    : S.user.premium || S.user.is_admin || (S.premium || []).includes(niveauDu(jour)) ? liste.map(([, cle], i) => Anatomie.figure(cle, i + 1)).join('')
      : offreAnatomie(niveauDu(jour));
  return {
    page: () => pageMemoire(renderId),
    planchesPartie: (jour, partie, total) => figures(planches(jour).filter(([p]) => Math.min(Number(p), total - 1) === partie), jour),
    fenetrePlanches(jour) {
      const d = document.createElement('dialog');
      d.innerHTML = `${figures(planches(jour), jour) || '<p>Pas encore de planche pour ce jour.</p>'}<p><button type="button">Fermer</button></p>`;
      d.querySelector('button').onclick = () => d.close();
      d.addEventListener('close', () => d.remove());
      addEventListener('hashchange', () => d.close(), { once: true });
      document.body.append(d);
      d.showModal();
      Anatomie.brancher(d);
    },
    rappels: (liste = []) => liste.length ? `<section class="bloc"><h3>À ne pas refaire</h3>${liste.map(r => `<div class="me-rappel"><b>${esc(r.titre)}</b><p>${esc(r.regle)}</p><small>Avant de vérifier : ${esc(r.reflexe)}</small></div>`).join('')}</section>` : '',
    bilan(zone, jour, b) {
      if (!zone || !b?.fiches) return;
      zone.hidden = false;
      zone.replaceChildren(memoBilan(b));
    },
    async bilanDuJour(zone, jour) {
      try { this.bilan(zone, jour, await api('memoire/bilan/jour-' + jour)); } catch (e) { fail(e); }
    },
    signaler(jour, langue, message) {
      if (['python', 'sql'].includes(langue)) api('memoire/execution/' + jour, { message }).catch(() => {});
    },
  };
})();
