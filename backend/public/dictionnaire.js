/* Developer Dictionary, Progression & Révision espacée, Developer Communication
   et Administration du Dictionnaire.
   Conçu sans framework dans le style natif de Code Master Academy. */

const Dico = (() => {
  const LEVEL_LABEL = { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé', professionnel: 'Professionnel' };
  const STATUS_LABEL = { decouvert: 'Découvert', en_cours: 'En cours', maitrise: 'Maîtrisé' };
  const PUB_LABEL = { draft: 'Brouillon', review: 'En révision', published: 'Publié', archived: 'Archivé' };
  const CAT_ICON = {
    layout: '</>', server: 'SRV', db: 'SQL', layers: 'ARC', cloud: 'CLD',
    cpu: 'IA', shield: 'SEC', globe: 'NET', code: 'ENG', palette: 'UX',
    plug: 'API', tool: 'DEV', verb: 'VRB', acronym: 'ACR', boxes: 'FWK',
  };

  let indexCache = null;
  let metaCache = null;

  async function apiReq(path, method = 'GET', body) {
    const r = await fetch('/api/' + path, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || 'Connexion au serveur impossible.'), { status: r.status });
    return j;
  }

  const badgeNiveau = l => `<span class="niv niv-${esc(l)}">${esc(LEVEL_LABEL[l] || l)}</span>`;
  const badgeStatut = s => s
    ? `<span class="vstat vstat-${esc(s)}">${s === 'maitrise' ? '✓ ' : s === 'en_cours' ? '◐ ' : '• '}${esc(STATUS_LABEL[s] || s)}</span>`
    : '<span class="vstat vstat-non_vu">Non vu</span>';
  const formatDate = d => d ? new Date(d).toLocaleDateString('fr') : '';
  const simpleText = t => String(t || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

  async function loadIndex(force = false) {
    if (!token) return [];
    if (indexCache && !force) return indexCache;
    try {
      const r = await api('vocab/terms-index');
      indexCache = r.terms || [];
      return indexCache;
    } catch {
      return indexCache || [];
    }
  }

  async function loadMeta(force = false) {
    if (metaCache && !force) return metaCache;
    const r = await api('vocab/meta');
    metaCache = r;
    return r;
  }

  /* ==================== FICHE TECHNIQUE COMPLÈTE (A–J) ==================== */
  function renderSheetHTML(data, { compact = false } = {}) {
    const { term: t, progress: p = {}, related = [], evaluations = [] } = data;
    const useCases = Array.isArray(t.use_cases) ? t.use_cases : [];
    const techs = Array.isArray(t.technologies) ? t.technologies : [];
    const days = Array.isArray(t.lesson_days) ? t.lesson_days : [];
    const choices = Array.isArray(t.quiz_choices) ? t.quiz_choices : [];

    return `<article class="fiche-sheet" data-slug="${esc(t.slug)}">
      <header class="fiche-head">
        <div>
          <h2 class="fiche-title">${esc(t.term)}</h2>
          <p class="fiche-fr">${esc(t.translation_fr)}</p>
          <div class="fiche-meta">
            ${badgeNiveau(t.level)}
            ${badgeStatut(p.status)}
            ${t.category_name ? `<span class="tech-chip">${esc(t.category_name)}</span>` : ''}
            ${p.views ? `<span class="doux petit">${p.views} vue${p.views > 1 ? 's' : ''}</span>` : ''}
          </div>
        </div>
        <div class="fiche-actions">
          <button type="button" class="fav-btn ${p.is_favorite ? 'actif' : ''}" data-fav="${esc(t.slug)}" aria-pressed="${Boolean(p.is_favorite)}">${p.is_favorite ? '★ Favori' : '☆ Favori'}</button>
          ${p.status !== 'maitrise' ? `<button type="button" class="sec" data-mark-progress="${esc(t.slug)}">${p.status === 'en_cours' ? 'En cours d’apprentissage' : 'Marquer « En cours »'}</button>` : ''}
        </div>
      </header>

      <section class="fiche-sec">
        <h4><span class="letter">C</span> Définition</h4>
        <p>${esc(t.definition)}</p>
      </section>

      <section class="fiche-sec">
        <h4><span class="letter">D</span> Explication approfondie</h4>
        <p>${esc(t.deep_explanation)}</p>
      </section>

      ${useCases.length ? `<section class="fiche-sec">
        <h4><span class="letter">E</span> Cas d’utilisation</h4>
        <ul>${useCases.map(u => `<li>${esc(u)}</li>`).join('')}</ul>
      </section>` : ''}

      ${t.code_example ? `<section class="fiche-sec">
        <h4><span class="letter">F</span> Exemple pratique <span class="doux" style="margin-left:auto;text-transform:none">${esc(t.code_lang || 'code')}</span></h4>
        <pre class="ex"><code>${esc(t.code_example)}</code></pre>
      </section>` : ''}

      ${techs.length ? `<section class="fiche-sec">
        <h4><span class="letter">G</span> Technologies associées</h4>
        <div class="chip-list">${techs.map(x => `<span class="tech-chip">${esc(x)}</span>`).join('')}</div>
      </section>` : ''}

      ${related.length ? `<section class="fiche-sec">
        <h4><span class="letter">H</span> Termes associés</h4>
        <div class="chip-list">${related.map(r => `<button type="button" class="rel-chip" data-open-term="${esc(r.slug)}">${esc(r.term)} <small style="opacity:.75">${r.user_status === 'maitrise' ? '✓' : ''}</small></button>`).join('')}</div>
      </section>` : ''}

      <section class="fiche-sec">
        <h4><span class="letter">I</span> Niveau de maîtrise & leçons reliées</h4>
        <div class="chip-list" style="margin-bottom:6px">
          ${badgeNiveau(t.level)}
          ${(t.tracks || []).map(tr => `<span class="tech-chip">${esc(tr)}</span>`).join('')}
          ${days.map(d => `<a class="rel-chip" href="#cours/${d}" data-close-drawer>Jour ${d}</a>`).join('')}
        </div>
        ${p.next_review_at ? `<p class="fiche-note-regle">Prochaine révision espacée : <b>${formatDate(p.next_review_at)}</b> (intervalle actuel : ${p.interval_days || 0} j · ${p.correct_attempts || 0}/${p.attempts || 0} réussite${(p.correct_attempts || 0) > 1 ? 's' : ''}).</p>` : '<p class="fiche-note-regle">Consulter cette fiche enregistre seulement la découverte. La maîtrise se valide par la vérification ci-dessous (sans impact sur le compteur d’heures pratiques).</p>'}
      </section>

      ${t.has_quiz && choices.length ? `<section class="fiche-sec fiche-quiz">
        <h4><span class="letter">J</span> Vérification des connaissances</h4>
        <form data-quiz-term="${esc(t.slug)}">
          <fieldset>
            <legend>${esc(t.quiz_question)}</legend>
            ${choices.map((c, i) => `<label><input type="radio" name="vq" value="${i}" required><span>${esc(c)}</span></label>`).join('')}
          </fieldset>
          <button type="submit">Valider ma réponse</button>
          <div class="fiche-quiz-res" hidden></div>
        </form>
      </section>` : ''}

      ${!compact && evaluations.length ? `<section class="fiche-sec">
        <h4>Historique de mes évaluations sur cette notion</h4>
        <div class="chip-list">${evaluations.map(ev => `<span class="vstat ${ev.passed ? 'vstat-maitrise' : 'vstat-en_cours'}">${ev.passed ? '✓ Réussi' : '✗ À revoir'} · ${esc(ev.source)} · ${formatDate(ev.created_at)}</span>`).join('')}</div>
      </section>` : ''}
    </article>`;
  }

  function bindSheetEvents(root, { onOpenTerm, onUpdated, source = 'quiz' } = {}) {
    const favBtn = $('[data-fav]', root);
    if (favBtn) {
      favBtn.onclick = async () => {
        const slug = favBtn.dataset.fav;
        try {
          const r = await api(`vocab/terms/${slug}/favorite`, {});
          favBtn.classList.toggle('actif', r.is_favorite);
          favBtn.setAttribute('aria-pressed', String(r.is_favorite));
          favBtn.textContent = r.is_favorite ? '★ Favori' : '☆ Favori';
          toast(r.is_favorite ? 'Notion ajoutée aux favoris.' : 'Notion retirée des favoris.');
          onUpdated?.();
        } catch (e) { fail(e); }
      };
    }

    const markBtn = $('[data-mark-progress]', root);
    if (markBtn) {
      markBtn.onclick = async () => {
        const slug = markBtn.dataset.markProgress;
        try {
          await api(`vocab/terms/${slug}/status`, { status: 'en_cours' });
          markBtn.textContent = 'En cours d’apprentissage';
          toast('Marqué « En cours d’apprentissage ». Valide le quiz pour maîtriser la notion.');
          onUpdated?.();
        } catch (e) { fail(e); }
      };
    }

    $$('[data-open-term]', root).forEach(btn => {
      btn.onclick = () => onOpenTerm?.(btn.dataset.openTerm);
    });

    const quizForm = $('[data-quiz-term]', root);
    if (quizForm) {
      quizForm.onsubmit = async e => {
        e.preventDefault();
        const slug = quizForm.dataset.quizTerm;
        const checked = $('[name=vq]:checked', quizForm);
        if (!checked) return;
        const btn = $('button[type=submit]', quizForm);
        btn.disabled = true;
        try {
          const r = await api(`vocab/terms/${slug}/quiz`, { answer: Number(checked.value), source });
          const resBox = $('.fiche-quiz-res', quizForm);
          resBox.hidden = false;
          resBox.className = 'fiche-quiz-res ' + (r.passed ? 'ok' : 'ko');
          const nextLabel = r.progress.interval_days > 0
            ? `Prochaine révision dans ${r.progress.interval_days} jour${r.progress.interval_days > 1 ? 's' : ''}.`
            : 'Cette notion reviendra très vite dans ta file de révision.';
          resBox.innerHTML = `<b>${r.passed ? 'Exact !' : 'Pas encore.'}</b> ${r.passed ? '' : `Réponse attendue : <b>${esc(r.correct_choice)}</b>. `}${esc(r.explanation)}<br><small>Statut : <b>${esc(STATUS_LABEL[r.progress.status] || r.progress.status)}</b> · ${nextLabel}</small>`;
          metaCache = null;
          onUpdated?.(r);
        } catch (err) {
          fail(err);
        } finally {
          btn.disabled = false;
        }
      };
    }
  }

  /* ==================== PANNEAU LATÉRAL CONTEXTUEL (TIRER/FERMER) ==================== */
  let drawerEl = null;
  let backdropEl = null;

  function closeDrawer() {
    backdropEl?.remove();
    drawerEl?.remove();
    backdropEl = null;
    drawerEl = null;
  }

  async function openDrawer(slugOrQuery = '', { source = 'lesson', onUpdated } = {}) {
    if (!token) return;
    closeDrawer();
    backdropEl = document.createElement('div');
    backdropEl.className = 'dico-backdrop';
    backdropEl.onclick = closeDrawer;

    drawerEl = document.createElement('aside');
    drawerEl.className = 'dico-drawer';
    drawerEl.setAttribute('role', 'dialog');
    drawerEl.setAttribute('aria-modal', 'true');
    drawerEl.setAttribute('aria-label', 'Developer Dictionary');
    drawerEl.innerHTML = `
      <div class="dico-drawer-head">
        <strong>&lt;/&gt; Developer Dictionary</strong>
        <div class="rangee">
          <a class="btn sec" href="#dictionnaire" style="min-height:32px;padding:0 12px;font-size:12.5px" data-full-dico>Ouvrir l’espace</a>
          <button type="button" class="sec" data-close>Fermer</button>
        </div>
      </div>
      <div class="dico-drawer-search">
        <input type="search" placeholder="Rechercher un terme ou une traduction…" aria-label="Rechercher dans le dictionnaire">
      </div>
      <div class="dico-drawer-body"><p class="doux">Chargement…</p></div>`;

    document.body.append(backdropEl, drawerEl);
    const body = $('.dico-drawer-body', drawerEl);
    const input = $('input', drawerEl);
    $('[data-close]', drawerEl).onclick = closeDrawer;
    $('[data-full-dico]', drawerEl).onclick = closeDrawer;

    const onKey = e => { if (e.key === 'Escape') { closeDrawer(); removeEventListener('keydown', onKey); } };
    addEventListener('keydown', onKey);

    const showTerm = async slug => {
      body.innerHTML = '<p class="doux">Chargement de la fiche…</p>';
      try {
        const data = await api(`vocab/terms/${encodeURIComponent(slug)}`);
        body.innerHTML = `<button type="button" class="sec" style="min-height:32px;padding:0 12px;font-size:12.5px;margin-bottom:12px" data-back-search>← Recherche</button>` + renderSheetHTML(data, { compact: true });
        $('[data-back-search]', body).onclick = () => showList(input.value);
        $$('[data-close-drawer]', body).forEach(a => a.addEventListener('click', closeDrawer));
        bindSheetEvents(body, {
          source,
          onOpenTerm: nextSlug => showTerm(nextSlug),
          onUpdated: () => {
            dailyCache = null;
            onUpdated?.();
            refreshDailyWidgets();
            if (typeof window.refreshLessonVocab === 'function') window.refreshLessonVocab();
          },
        });
      } catch (e) {
        body.innerHTML = `<div class="avis ko">${esc(e.message)}</div>`;
      }
    };

    const showList = async (query = '') => {
      const idx = await loadIndex();
      const qNorm = simpleText(query.trim());
      const matches = (qNorm
        ? idx.filter(t =>
            simpleText(t.term).includes(qNorm) ||
            simpleText(t.translation_fr).includes(qNorm) ||
            simpleText(t.short_def).includes(qNorm) ||
            (t.aliases || []).some(a => simpleText(a).includes(qNorm)))
        : idx
      ).slice(0, 24);
      if (!matches.length) {
        body.innerHTML = '<p class="doux">Aucune notion trouvée pour cette recherche.</p>';
        return;
      }
      body.innerHTML = `<div class="dico-quick-list">${matches.map(t => `
        <button type="button" class="dico-quick-item" data-pick="${esc(t.slug)}">
          <div><b>${esc(t.term)}</b><small>${esc(t.translation_fr)}</small></div>
          ${badgeNiveau(t.level)}
        </button>`).join('')}</div>`;
      $$('[data-pick]', body).forEach(b => { b.onclick = () => showTerm(b.dataset.pick); });
    };

    let tmr;
    input.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => showList(input.value), 120); };

    if (slugOrQuery) {
      const idx = await loadIndex();
      const target = idx.find(t => t.slug === slugOrQuery)
        || idx.find(t => simpleText(t.term) === simpleText(slugOrQuery))
        || idx.find(t => (t.aliases || []).some(a => simpleText(a) === simpleText(slugOrQuery)));
      if (target) {
        input.value = target.term;
        await showTerm(target.slug);
        return;
      }
      input.value = slugOrQuery;
    }
    await showList(input.value);
  }

  /* ==================== VUE PRINCIPALE : #dictionnaire ==================== */
  async function viewDictionnaire(arg) {
    app.innerHTML = '<p class="doux">Chargement du Developer Dictionary…</p>';
    let meta;
    try { meta = await loadMeta(true); } catch (e) {
      app.innerHTML = `<div class="bloc"><h2>Dictionnaire indisponible</h2><p>${esc(e.message)}</p></div>`;
      return;
    }

    const st = {
      tab: arg === 'revisions' ? 'revisions' : arg === 'parcours' ? 'parcours' : arg === 'favoris' ? 'favoris' : 'explorer',
      q: '',
      category: '',
      level: '',
      track: '',
      sort: 'popular',
      favorite: false,
      offset: 0,
      limit: 24,
      selectedSlug: arg && !['revisions', 'parcours', 'favoris', 'explorer'].includes(arg) ? arg : null,
    };

    const drawShell = () => {
      const s = meta.stats;
      app.innerHTML = `
        <header class="tete">
          <div>
            <h1>Developer Dictionary</h1>
            <p class="doux">Vocabulaire professionnel, culture technologique et révision espacée · suivi indépendant du compteur pratique.</p>
          </div>
          <div class="rangee">
            <a class="btn sec" href="#frameworks">Cours Frameworks</a>
            <a class="btn sec" href="#communication">Developer Communication →</a>
          </div>
        </header>
        <div class="dico-tabs" role="tablist">
          <button type="button" role="tab" data-tab="explorer" aria-selected="${st.tab === 'explorer'}">Explorer</button>
          <button type="button" role="tab" data-tab="parcours" aria-selected="${st.tab === 'parcours'}">Parcours</button>
          <button type="button" role="tab" data-tab="revisions" aria-selected="${st.tab === 'revisions'}">Révisions & Suivi${s.a_reviser ? `<span class="pill-count">${s.a_reviser}</span>` : ''}</button>
          <button type="button" role="tab" data-tab="favoris" aria-selected="${st.tab === 'favoris'}">Favoris & Historique</button>
        </div>
        <div id="dico-zone"></div>`;
      $$('[data-tab]').forEach(b => {
        b.onclick = () => {
          st.tab = b.dataset.tab;
          st.selectedSlug = null;
          drawShell();
          drawTab();
        };
      });
    };

    const drawTab = async () => {
      const zone = $('#dico-zone');
      if (!zone) return;
      if (st.selectedSlug) return drawTermDetail(zone, st.selectedSlug);
      if (st.tab === 'explorer') return drawExplorer(zone);
      if (st.tab === 'parcours') return drawPaths(zone);
      if (st.tab === 'revisions') return drawRevisions(zone);
      return drawFavHistory(zone);
    };

    const drawTermDetail = async (zone, slug) => {
      zone.innerHTML = '<p class="doux">Chargement de la fiche technique…</p>';
      try {
        const data = await api(`vocab/terms/${encodeURIComponent(slug)}`);
        zone.innerHTML = `<div class="bloc">
          <p style="margin-bottom:14px"><button type="button" class="sec" data-retour style="min-height:34px;padding:0 14px;font-size:13px">← Retour au dictionnaire</button></p>
          ${renderSheetHTML(data)}
        </div>`;
        $('[data-retour]', zone).onclick = () => { st.selectedSlug = null; drawTab(); };
        bindSheetEvents(zone, {
          source: 'quiz',
          onOpenTerm: next => { st.selectedSlug = next; drawTermDetail(zone, next); scrollTo(0, 0); },
          onUpdated: async () => { meta = await loadMeta(true); },
        });
      } catch (e) {
        zone.innerHTML = `<div class="avis ko">${esc(e.message)}</div><button type="button" class="sec" data-retour>Retour</button>`;
        $('[data-retour]', zone).onclick = () => { st.selectedSlug = null; drawTab(); };
      }
    };

    const drawExplorer = async zone => {
      const s = meta.stats;
      const daily = await loadDaily(false).catch(() => null);
      zone.innerHTML = `
        ${daily?.daily_term ? `<div class="bloc" style="border-color:${daily.practical.done || daily.today.goal_done ? '#2ee88f55' : 'var(--ligne)'};background:linear-gradient(150deg,#12221b,#151918);margin-bottom:16px">
          <div class="rangee" style="justify-content:space-between;align-items:center">
            <div>
              <span class="niv niv-debutant">Notion du jour · ${esc(daily.date)}</span>
              ${daily.streak_days ? ` <span class="vstat vstat-en_cours">Série : ${daily.streak_days} j</span>` : ''}
              ${daily.today.goal_done ? ' <span class="vstat vstat-maitrise">✓ Objectif validé</span>' : ''}
              <h3 style="margin:8px 0 2px;font:600 18px var(--mono);color:var(--vert)">${esc(daily.daily_term.term)} <small class="doux" style="font-family:var(--texte-police);font-weight:400">· ${esc(daily.daily_term.translation_fr)}</small></h3>
              <p class="doux petit" style="margin:0">${esc(daily.daily_term.definition)}</p>
            </div>
            <button type="button" id="d-open-daily">${daily.today.goal_done ? 'Revoir la fiche' : 'Apprendre & valider →'}</button>
          </div>
        </div>` : ''}
        <div class="dico-kpis">
          <div class="dico-kpi"><span>Notions disponibles</span><b>${s.total_published}</b></div>
          <div class="dico-kpi"><span>Découvertes</span><b>${s.decouvert + s.en_cours + s.maitrise}</b></div>
          <div class="dico-kpi accent"><span>Maîtrisées (validées)</span><b>${s.maitrise}</b></div>
          <div class="dico-kpi warn"><span>À réviser</span><b>${s.a_reviser}</b></div>
          <div class="dico-kpi violet"><span>Catégories étudiées</span><b>${s.categories_studied}/${meta.categories.length}</b></div>
        </div>

        <section class="bloc">
          <div class="dico-barre">
            <label class="dico-search-col">Recherche (terme, français, alias, définition)
              <span class="dico-search-wrap" style="display:block"><input type="search" id="dq" placeholder="ex: Date Picker, Sélecteur, Middleware, JSON…" value="${esc(st.q)}"></span>
            </label>
            <label>Catégorie
              <select id="dcat"><option value="">Toutes (${meta.categories.length})</option>${meta.categories.map(c => `<option value="${esc(c.slug)}" ${st.category === c.slug ? 'selected' : ''}>${esc(c.name)} (${c.count})</option>`).join('')}</select>
            </label>
            <label>Niveau
              <select id="dlvl"><option value="">Tous les niveaux</option>${meta.levels.map(l => `<option value="${esc(l.id)}" ${st.level === l.id ? 'selected' : ''}>${esc(l.label)}</option>`).join('')}</select>
            </label>
            <label>Spécialisation
              <select id="dtrk"><option value="">Tous les parcours</option>${meta.tracks.map(t => `<option value="${esc(t.id)}" ${st.track === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}</select>
            </label>
            <label>Tri
              <select id="dsort">
                <option value="popular" ${st.sort === 'popular' ? 'selected' : ''}>Populaires</option>
                <option value="recent" ${st.sort === 'recent' ? 'selected' : ''}>Récemment ajoutées</option>
                <option value="alpha" ${st.sort === 'alpha' ? 'selected' : ''}>Alphabétique</option>
                <option value="due" ${st.sort === 'due' ? 'selected' : ''}>À réviser en priorité</option>
              </select>
            </label>
          </div>
          <div class="dico-filtre-chips">
            <button type="button" id="dfav" class="${st.favorite ? 'actif' : ''}">★ Favoris uniquement</button>
            ${['debutant', 'intermediaire', 'avance', 'professionnel'].map(l => `<button type="button" data-lvl-chip="${l}" class="${st.level === l ? 'actif' : ''}">${LEVEL_LABEL[l]}</button>`).join('')}
            ${(st.q || st.category || st.level || st.track || st.favorite) ? '<button type="button" id="dreset">Réinitialiser</button>' : ''}
          </div>
          <div id="dresults"><p class="doux">Recherche…</p></div>
        </section>

        ${(!st.q && !st.category && !st.level && !st.track && !st.favorite) ? `
          <section class="bloc">
            <h2>Catégories du métier (${meta.categories.length})</h2>
            <div class="dico-cats">
              ${meta.categories.map(c => `<button type="button" class="dico-cat ${st.category === c.slug ? 'actif' : ''}" data-cat-pick="${esc(c.slug)}">
                <div class="dico-cat-top"><span class="dico-cat-ico">${esc(CAT_ICON[c.icon] || 'DEV')}</span><span class="dico-cat-count">${c.count}</span></div>
                <b>${esc(c.name)}</b>
                <small>${esc(c.name_fr)}</small>
              </button>`).join('')}
            </div>
          </section>
          <div class="deux">
            <section class="bloc"><h2>Notions populaires</h2><div class="dico-quick-list">${meta.popular.map(t => `<button type="button" class="dico-quick-item" data-open="${esc(t.slug)}"><div><b>${esc(t.term)}</b><small>${esc(t.translation_fr)}</small></div>${badgeNiveau(t.level)}</button>`).join('')}</div></section>
            <section class="bloc"><h2>Récemment ajoutées</h2><div class="dico-quick-list">${meta.recent.map(t => `<button type="button" class="dico-quick-item" data-open="${esc(t.slug)}"><div><b>${esc(t.term)}</b><small>${esc(t.translation_fr)}</small></div>${badgeNiveau(t.level)}</button>`).join('')}</div></section>
          </div>` : ''}`;

      const fetchList = async () => {
        const resZone = $('#dresults', zone);
        if (!resZone) return;
        const params = new URLSearchParams({
          q: st.q, category: st.category, level: st.level, track: st.track,
          sort: st.sort, limit: String(st.limit), offset: String(st.offset),
          ...(st.favorite ? { favorite: '1' } : {}),
        });
        try {
          const data = await api('vocab/terms?' + params.toString());
          if (!data.terms.length) {
            resZone.innerHTML = '<div class="avis">Aucune notion ne correspond à ces filtres.</div>';
            return;
          }
          resZone.innerHTML = `
            <p class="doux petit" style="margin-bottom:10px">${data.total} notion${data.total > 1 ? 's' : ''} trouvée${data.total > 1 ? 's' : ''}</p>
            <div class="dico-grid">
              ${data.terms.map(t => `<article class="term-card" data-open="${esc(t.slug)}" tabindex="0" role="button">
                <div class="term-card-head">
                  <div><h3>${esc(t.term)}</h3><p class="fr">${esc(t.translation_fr)}</p></div>
                  <button type="button" class="fav-btn ${t.is_favorite ? 'actif' : ''}" data-card-fav="${esc(t.slug)}" title="Favori">${t.is_favorite ? '★' : '☆'}</button>
                </div>
                <p class="def">${esc(t.definition)}</p>
                <div class="term-card-foot">${badgeNiveau(t.level)}${badgeStatut(t.user_status)}</div>
              </article>`).join('')}
            </div>
            ${data.total > st.limit ? `<div class="dico-pager">
              <button type="button" class="sec" id="dprev" ${st.offset === 0 ? 'disabled' : ''}>← Précédent</button>
              <span class="doux petit">Page ${Math.floor(st.offset / st.limit) + 1} / ${Math.ceil(data.total / st.limit)}</span>
              <button type="button" class="sec" id="dnext" ${st.offset + st.limit >= data.total ? 'disabled' : ''}>Suivant →</button>
            </div>` : ''}`;

          $$('[data-open]', resZone).forEach(el => {
            el.onclick = e => {
              if (e.target.closest('[data-card-fav]')) return;
              st.selectedSlug = el.dataset.open;
              drawTab();
              scrollTo(0, 0);
            };
            el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } };
          });
          $$('[data-card-fav]', resZone).forEach(b => {
            b.onclick = async e => {
              e.stopPropagation();
              try {
                const r = await api(`vocab/terms/${b.dataset.cardFav}/favorite`, {});
                b.classList.toggle('actif', r.is_favorite);
                b.textContent = r.is_favorite ? '★' : '☆';
              } catch (err) { fail(err); }
            };
          });
          const prev = $('#dprev', resZone), next = $('#dnext', resZone);
          if (prev) prev.onclick = () => { st.offset = Math.max(0, st.offset - st.limit); fetchList(); };
          if (next) next.onclick = () => { st.offset += st.limit; fetchList(); };
        } catch (err) {
          resZone.innerHTML = `<div class="avis ko">${esc(err.message)}</div>`;
        }
      };

      let timer;
      $('#dq', zone).oninput = e => { st.q = e.target.value; st.offset = 0; clearTimeout(timer); timer = setTimeout(fetchList, 180); };
      $('#dcat', zone).onchange = e => { st.category = e.target.value; st.offset = 0; drawExplorer(zone); };
      $('#dlvl', zone).onchange = e => { st.level = e.target.value; st.offset = 0; drawExplorer(zone); };
      $('#dtrk', zone).onchange = e => { st.track = e.target.value; st.offset = 0; drawExplorer(zone); };
      $('#dsort', zone).onchange = e => { st.sort = e.target.value; st.offset = 0; fetchList(); };
      $('#dfav', zone).onclick = () => { st.favorite = !st.favorite; st.offset = 0; drawExplorer(zone); };
      $$('[data-lvl-chip]', zone).forEach(b => { b.onclick = () => { st.level = st.level === b.dataset.lvlChip ? '' : b.dataset.lvlChip; st.offset = 0; drawExplorer(zone); }; });
      const reset = $('#dreset', zone);
      if (reset) reset.onclick = () => { Object.assign(st, { q: '', category: '', level: '', track: '', favorite: false, offset: 0 }); drawExplorer(zone); };
      const dailyBtn = $('#d-open-daily', zone);
      if (dailyBtn && daily?.daily_term) dailyBtn.onclick = () => openDrawer(daily.daily_term.slug, { source: 'review' });
      $$('[data-cat-pick]', zone).forEach(b => { b.onclick = () => { st.category = b.dataset.catPick; st.offset = 0; drawExplorer(zone); scrollTo(0, 0); }; });
      $$('[data-open]', zone).forEach(b => { b.onclick = () => { st.selectedSlug = b.dataset.open; drawTab(); scrollTo(0, 0); }; });

      await fetchList();
    };

    const drawPaths = async zone => {
      zone.innerHTML = '<p class="doux">Chargement des parcours…</p>';
      const data = await api('vocab/progress');
      zone.innerHTML = `<p class="doux">Le vocabulaire s’adapte à ta spécialisation et évolue du niveau Débutant au niveau Professionnel.</p>` +
        data.paths.map(p => {
          const pct = p.total ? Math.round((p.mastered / p.total) * 100) : 0;
          return `<section class="path-card">
            <div class="path-head">
              <div><h2 style="margin:0">${esc(p.name)}</h2><p class="doux petit" style="margin:2px 0 0">${esc(p.description)}</p></div>
              <span class="etat ok">${p.mastered} / ${p.total} maîtrisées (${pct}%)</span>
            </div>
            <div class="jauge"><span style="width:${pct}%"></span></div>
            <div class="path-terms">
              ${(p.term_slugs || []).map(slug => `<button type="button" class="rel-chip" data-open="${esc(slug)}">${esc(slug)}</button>`).join('')}
            </div>
          </section>`;
        }).join('');
      $$('[data-open]', zone).forEach(b => { b.onclick = () => { st.selectedSlug = b.dataset.open; drawTab(); }; });
    };

    const drawRevisions = async zone => {
      zone.innerHTML = '<p class="doux">Chargement de ta progression…</p>';
      const data = await api('vocab/progress');
      const s = data.stats;
      let reviewIdx = 0;

      const render = () => {
        const current = data.due[reviewIdx];
        zone.innerHTML = `
          <div class="dico-kpis">
            <div class="dico-kpi"><span>Découvertes</span><b>${s.decouvert + s.en_cours + s.maitrise}</b></div>
            <div class="dico-kpi violet"><span>En cours</span><b>${s.en_cours}</b></div>
            <div class="dico-kpi accent"><span>Maîtrisées</span><b>${s.maitrise}</b></div>
            <div class="dico-kpi warn"><span>À réviser maintenant</span><b>${data.due.length}</b></div>
            <div class="dico-kpi"><span>Taux de réussite quiz</span><b>${s.evaluations.rate}%</b></div>
          </div>

          <section class="bloc">
            <h2>Session de révision espacée</h2>
            <p class="doux petit">Les notions mal comprises reviennent rapidement. La maîtrise n’est validée qu’après réussite aux vérifications.</p>
            ${current ? `<div class="review-card">
              <div class="rangee" style="justify-content:space-between;margin-bottom:10px">
                <div><b style="font:600 20px var(--mono);color:var(--vert)">${esc(current.term)}</b> <span class="doux">· ${esc(current.translation_fr)}</span></div>
                ${badgeNiveau(current.level)}
              </div>
              <form id="rev-form" class="fiche-quiz">
                <fieldset>
                  <legend>${esc(current.quiz_question)}</legend>
                  ${(current.quiz_choices || []).map((c, i) => `<label><input type="radio" name="rq" value="${i}" required><span>${esc(c)}</span></label>`).join('')}
                </fieldset>
                <div class="rangee">
                  <button type="submit">Vérifier</button>
                  <button type="button" class="sec" data-see="${esc(current.slug)}">Voir la fiche complète</button>
                  <span class="doux petit" style="margin-left:auto">Notion ${reviewIdx + 1} / ${data.due.length}</span>
                </div>
                <div id="rev-res" class="fiche-quiz-res" hidden></div>
              </form>
            </div>` : '<div class="avis ok">Aucune révision en attente pour le moment. Explore de nouvelles notions et valide leur quiz pour alimenter ton planning espacé !</div>'}
          </section>

          <div class="deux">
            <section class="bloc">
              <h2>Progression par niveau</h2>
              ${s.by_level.map(l => {
                const pct = l.total ? Math.round((l.maitrise / l.total) * 100) : 0;
                return `<div class="niveau"><span>${badgeNiveau(l.level)}</span><b>${l.maitrise} / ${l.total}</b><div class="jauge"><span style="width:${pct}%"></span></div></div>`;
              }).join('')}
            </section>
            <section class="bloc">
              <h2>Dernières évaluations</h2>
              ${data.evaluations.length ? `<div class="dico-quick-list">${data.evaluations.slice(0, 8).map(ev => `<div class="dico-quick-item" style="cursor:default">
                <div><b>${esc(ev.term_label || ev.term_slug)}</b><small>${esc(ev.source)} · ${formatDate(ev.created_at)}</small></div>
                <span class="vstat ${ev.passed ? 'vstat-maitrise' : 'vstat-en_cours'}">${ev.passed ? '✓ Réussi' : '✗ À revoir'}</span>
              </div>`).join('')}</div>` : '<p class="doux petit">Aucune évaluation enregistrée pour le moment.</p>'}
            </section>
          </div>`;

        const see = $('[data-see]', zone);
        if (see) see.onclick = () => { st.selectedSlug = see.dataset.see; drawTab(); };
        const form = $('#rev-form', zone);
        if (form) {
          form.onsubmit = async e => {
            e.preventDefault();
            const chosen = $('[name=rq]:checked', form);
            if (!chosen) return;
            try {
              const r = await api(`vocab/terms/${current.slug}/quiz`, { answer: Number(chosen.value), source: 'review' });
              const box = $('#rev-res', form);
              box.hidden = false;
              box.className = 'fiche-quiz-res ' + (r.passed ? 'ok' : 'ko');
              box.innerHTML = `<b>${r.passed ? 'Bien joué !' : 'À revoir bientôt.'}</b> ${r.passed ? '' : `Attendu : <b>${esc(r.correct_choice)}</b>. `}${esc(r.explanation)}<p style="margin-top:8px"><button type="button" class="sec" id="rev-next">${reviewIdx + 1 < data.due.length ? 'Notion suivante →' : 'Terminer la session'}</button></p>`;
              $('#rev-next', box).onclick = async () => {
                meta = await loadMeta(true);
                if (reviewIdx + 1 < data.due.length) { reviewIdx++; render(); }
                else drawRevisions(zone);
              };
            } catch (err) { fail(err); }
          };
        }
      };
      render();
    };

    const drawFavHistory = async zone => {
      const data = await api('vocab/progress');
      zone.innerHTML = `<div class="deux">
        <section class="bloc">
          <h2>Mes favoris (${data.favorites.length})</h2>
          ${data.favorites.length ? `<div class="dico-quick-list">${data.favorites.map(f => `<button type="button" class="dico-quick-item" data-open="${esc(f.slug)}">
            <div><b>★ ${esc(f.term)}</b><small>${esc(f.translation_fr)}</small></div>
            ${badgeStatut(f.status)}
          </button>`).join('')}</div>` : '<p class="doux petit">Aucune notion enregistrée en favori.</p>'}
        </section>
        <section class="bloc">
          <h2>Historique récent (${data.history.length})</h2>
          ${data.history.length ? `<div class="dico-quick-list">${data.history.map(h => `<button type="button" class="dico-quick-item" ${h.pub_status === 'published' ? `data-open="${esc(h.slug)}"` : 'disabled'}>
            <div><b>${esc(h.term)}</b><small>${h.views} vue${h.views > 1 ? 's' : ''} · ${formatDate(h.last_viewed_at)}${h.pub_status && h.pub_status !== 'published' ? ' (archivée)' : ''}</small></div>
            ${badgeStatut(h.user_status)}
          </button>`).join('')}</div>` : '<p class="doux petit">Consulte des fiches pour voir ton historique apparaître ici.</p>'}
        </section>
      </div>`;
      $$('[data-open]', zone).forEach(b => { b.onclick = () => { st.selectedSlug = b.dataset.open; drawTab(); }; });
    };

    drawShell();
    await drawTab();
  }

  /* ==================== VUE : #communication (DEVELOPER COMMUNICATION) ==================== */
  async function viewCommunication() {
    app.innerHTML = '<p class="doux">Chargement des exercices de communication…</p>';
    const data = await api('vocab/communication/exercises');
    let activeType = 'all';
    let selectedSlug = data.exercises[0]?.slug;

    const render = async () => {
      const filtered = activeType === 'all' ? data.exercises : data.exercises.filter(e => e.type === activeType);
      const current = data.exercises.find(e => e.slug === selectedSlug) || filtered[0];
      if (current) selectedSlug = current.slug;

      app.innerHTML = `
        <header class="tete">
          <div>
            <h1>Developer Communication</h1>
            <p class="doux">Apprends à expliquer, comparer, défendre une architecture et résoudre un incident avec un vocabulaire professionnel exact.</p>
          </div>
          <a class="btn sec" href="#dictionnaire">← Developer Dictionary</a>
        </header>

        <div class="comm-banner">
          <span><b>Mode d’évaluation transparent :</b> aucune API IA payante externe n’est configurée dans CMA. Le retour repose sur un <b>analyseur pédagogique local</b> (exactitude conceptuelle, détection de confusions, clarté structurelle et anti-bourrage de jargon).</span>
          <span class="comm-badge">Analyse locale</span>
        </div>

        <div class="dico-filtre-chips">
          <button type="button" data-ctype="all" class="${activeType === 'all' ? 'actif' : ''}">Tous (${data.exercises.length})</button>
          ${Object.entries(data.types).map(([k, label]) => `<button type="button" data-ctype="${esc(k)}" class="${activeType === k ? 'actif' : ''}">${esc(label)}</button>`).join('')}
        </div>

        <div class="comm-layout">
          <aside class="comm-list">
            ${filtered.map(ex => `<button type="button" class="comm-item ${ex.slug === selectedSlug ? 'actif' : ''}" data-ex="${esc(ex.slug)}">
              <div class="rangee" style="justify-content:space-between;gap:6px">${badgeNiveau(ex.level)}${ex.progress.passed ? '<span class="vstat vstat-maitrise">✓ Validé</span>' : ex.progress.best_score !== null ? `<span class="vstat vstat-en_cours">${ex.progress.best_score}%</span>` : ''}</div>
              <b>${esc(ex.title)}</b>
              <small>${esc(ex.type_label)}</small>
            </button>`).join('')}
          </aside>

          <div class="comm-editor">
            ${current ? `<section class="bloc">
              <div class="rangee" style="justify-content:space-between;margin-bottom:8px">
                <span class="tech-chip">${esc(current.type_label)}</span>
                ${badgeNiveau(current.level)}
              </div>
              <h2>${esc(current.title)}</h2>
              <div class="avis"><b>Mise en situation :</b> ${esc(current.context)}</div>
              <p><b>Consigne :</b> ${esc(current.prompt)}</p>
              ${current.linked_terms.length ? `<div class="chip-list" style="margin-bottom:14px">${current.linked_terms.map(slug => `<button type="button" class="rel-chip" data-peek="${esc(slug)}">${esc(slug)}</button>`).join('')}</div>` : ''}
              <form id="comm-form">
                <label>Ta réponse (minimum recommandé : ~${current.min_words} mots, en phrases complètes)
                  <textarea class="champ" id="comm-text" required placeholder="Explique avec tes propres mots, structure ton raisonnement et illustre avec un exemple concret…"></textarea>
                </label>
                <div class="rangee">
                  <button type="submit">Analyser mon explication</button>
                  <button type="button" class="sec" id="comm-hist-btn">Mon historique</button>
                </div>
              </form>
              <div id="comm-feedback" style="margin-top:16px"></div>
            </section>` : '<div class="bloc">Aucun exercice dans cette catégorie.</div>'}
          </div>
        </div>
        <div id="comm-history"></div>`;

      $$('[data-ctype]').forEach(b => { b.onclick = () => { activeType = b.dataset.ctype; render(); }; });
      $$('[data-ex]').forEach(b => { b.onclick = () => { selectedSlug = b.dataset.ex; render(); }; });
      $$('[data-peek]').forEach(b => { b.onclick = () => openDrawer(b.dataset.peek, { source: 'communication' }); });

      const form = $('#comm-form');
      if (form && current) {
        form.onsubmit = async e => {
          e.preventDefault();
          const btn = $('button[type=submit]', form);
          btn.disabled = true;
          try {
            const r = await api('vocab/communication/evaluate', {
              exercise_slug: current.slug,
              response: $('#comm-text').value,
            });
            const fb = $('#comm-feedback');
            fb.innerHTML = `
              <div class="avis ${r.passed ? 'ok' : 'ko'}"><b>Tentative #${r.attempt_number} — ${r.score}/100 :</b> ${esc(r.verdict)}</div>
              <div class="comm-scores">
                <div class="comm-score ${r.accuracy_score < 60 ? 'ko' : ''}"><span>Exactitude</span><b>${r.accuracy_score}%</b></div>
                <div class="comm-score ${r.clarity_score < 60 ? 'warn' : ''}"><span>Clarté</span><b>${r.clarity_score}%</b></div>
                <div class="comm-score ${r.precision_score < 60 ? 'warn' : ''}"><span>Précision</span><b>${r.precision_score}%</b></div>
              </div>
              ${r.misused_terms.length ? `<div class="erreur"><b>Termes ou concepts à corriger</b><div>${r.misused_terms.map(m => `<p><b>${esc(m.issue)} :</b> ${esc(m.fix)}</p>`).join('')}</div></div>` : ''}
              ${r.covered_concepts.length ? `<p class="petit"><b>Notions comprises :</b> ${r.covered_concepts.map(c => `<span class="vstat vstat-maitrise">✓ ${esc(c)}</span>`).join(' ')}</p>` : ''}
              ${r.suggestions.length ? `<section class="fiche-sec" style="margin-bottom:10px"><h4>Axes d’amélioration</h4><ul>${r.suggestions.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>` : ''}
              ${r.improved_vocab.length ? `<section class="fiche-sec" style="margin-bottom:10px"><h4>Vocabulaire professionnel conseillé</h4><ul>${r.improved_vocab.map(v => `<li><code>${esc(v.term)}</code>${v.why ? ` — ${esc(v.why)}` : ''}</li>`).join('')}</ul></section>` : ''}
              <div class="avis"><b>Défi de reformulation :</b> ${esc(r.follow_up_prompt)}</div>`;
            const ref = data.exercises.find(x => x.slug === current.slug);
            if (ref) {
              ref.progress.attempts += 1;
              ref.progress.best_score = Math.max(ref.progress.best_score || 0, r.score);
              ref.progress.passed = ref.progress.passed || r.passed;
            }
          } catch (err) {
            fail(err);
          } finally {
            btn.disabled = false;
          }
        };
      }

      const histBtn = $('#comm-hist-btn');
      if (histBtn) {
        histBtn.onclick = async () => {
          const zone = $('#comm-history');
          const { history } = await api('vocab/communication/history');
          zone.innerHTML = `<section class="bloc" style="margin-top:16px"><h2>Historique de mes tentatives</h2>
            ${history.length ? `<div class="admin-table-wrap"><table><thead><tr><th>Exercice</th><th>Type</th><th>Score</th><th>Statut</th><th>Date</th></tr></thead><tbody>
              ${history.map(h => `<tr><td>${esc(h.exercise_title)} (#${h.attempt_number})</td><td>${esc(h.type_label)}</td><td><code>${h.score}%</code></td><td><span class="vstat ${h.passed ? 'vstat-maitrise' : 'vstat-en_cours'}">${h.passed ? 'Validé' : 'À reformuler'}</span></td><td>${formatDate(h.created_at)}</td></tr>`).join('')}
            </tbody></table></div>` : '<p class="doux">Aucune tentative enregistrée.</p>'}</section>`;
          zone.scrollIntoView({ behavior: 'smooth' });
        };
      }
    };
    render();
  }

  /* ==================== VUE ADMIN : #admin-dico ==================== */
  async function viewAdminDico() {
    if (!S.user.is_admin) {
      app.innerHTML = '<div class="bloc"><h2>Accès refusé</h2><p>Cette section appartient à l’administration de l’académie.</p></div>';
      return;
    }
    let tab = 'terms';
    let editing = null;
    let statusFilter = '';
    let searchQ = '';

    const loadAll = async () => {
      const [overview, termsRes, catsRes, pathsRes] = await Promise.all([
        api('admin/vocab/overview'),
        api('admin/vocab/terms?' + new URLSearchParams({ q: searchQ, status: statusFilter })),
        api('admin/vocab/categories'),
        api('admin/vocab/paths'),
      ]);
      return { overview, terms: termsRes.terms, categories: catsRes.categories, paths: pathsRes.paths };
    };

    const draw = async () => {
      app.innerHTML = '<p class="doux">Chargement de l’administration du dictionnaire…</p>';
      let state;
      try { state = await loadAll(); } catch (e) {
        app.innerHTML = `<div class="avis ko">${esc(e.message)}</div>`;
        return;
      }
      const { overview, terms, categories, paths } = state;

      app.innerHTML = `
        <header class="tete">
          <div>
            <h1>Administration · Dictionnaire</h1>
            <p class="doux">Espace réservé à l’équipe. Les modifications ou archivages n’altèrent jamais les historiques déjà validés des étudiants.</p>
          </div>
          <span class="comm-badge">Academy Administration</span>
        </header>

        <div class="dico-kpis">
          <div class="dico-kpi"><span>Total notions</span><b>${overview.total}</b></div>
          <div class="dico-kpi accent"><span>Publiées</span><b>${overview.published}</b></div>
          <div class="dico-kpi warn"><span>En révision</span><b>${overview.review}</b></div>
          <div class="dico-kpi"><span>Brouillons / Archivées</span><b>${overview.draft} / ${overview.archived}</b></div>
          <div class="dico-kpi violet"><span>Évaluations préservées</span><b>${overview.evaluations}</b></div>
        </div>

        <div class="dico-tabs">
          <button type="button" data-atab="terms" aria-selected="${tab === 'terms'}">Notions (${overview.total})</button>
          <button type="button" data-atab="categories" aria-selected="${tab === 'categories'}">Catégories (${overview.categories})</button>
          <button type="button" data-atab="paths" aria-selected="${tab === 'paths'}">Parcours (${overview.paths})</button>
        </div>

        <div id="admin-dico-body"></div>`;

      $$('[data-atab]').forEach(b => { b.onclick = () => { tab = b.dataset.atab; editing = null; draw(); }; });
      const body = $('#admin-dico-body');

      if (tab === 'terms') {
        const cur = editing || {
          term: '', slug: '', translation_fr: '', category_slug: categories[0]?.slug || '',
          level: 'debutant', tracks: ['fullstack'], definition: '', deep_explanation: '',
          use_cases: [], code_example: '', code_lang: 'js', technologies: [],
          related_slugs: [], lesson_days: [], aliases: [],
          quiz_question: '', quiz_choices: ['', '', ''], quiz_correct: 0, quiz_explanation: '',
          status: 'draft',
        };
        body.innerHTML = `<div class="admin-dico-grid">
          <section class="bloc">
            <div class="rangee" style="margin-bottom:10px">
              <input type="search" id="aq" placeholder="Filtrer par terme ou slug…" value="${esc(searchQ)}" style="flex:1;margin:0;min-height:38px">
              <select id="astatus" style="width:160px;margin:0;min-height:38px">
                <option value="">Tous statuts</option>
                ${Object.entries(PUB_LABEL).map(([k, v]) => `<option value="${k}" ${statusFilter === k ? 'selected' : ''}>${v}</option>`).join('')}
              </select>
              <button type="button" class="sec" id="anew" style="min-height:38px;padding:0 14px">+ Nouvelle</button>
            </div>
            <div class="admin-table-wrap">
              <table>
                <thead><tr><th>Terme</th><th>Niveau</th><th>Statut</th><th>Actions</th></tr></thead>
                <tbody>
                  ${terms.map(t => `<tr class="${editing?.id === t.id ? 'actif' : ''}">
                    <td><b>${esc(t.term)}</b><br><small class="doux">${esc(t.translation_fr)} · <code>${esc(t.slug)}</code></small></td>
                    <td>${badgeNiveau(t.level)}</td>
                    <td><span class="status-pill status-${esc(t.status)}">${esc(PUB_LABEL[t.status] || t.status)}</span></td>
                    <td class="rangee" style="gap:4px">
                      <button type="button" class="sec" data-edit="${t.id}">Éditer</button>
                      ${t.status !== 'published' ? `<button type="button" data-pub="${t.id}">Publier</button>` : `<button type="button" class="sec" data-unpub="${t.id}">Dépublier</button>`}
                      ${t.status !== 'archived' ? `<button type="button" class="sec danger" data-arch="${t.id}">Archiver</button>` : ''}
                    </td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>

          <section class="bloc">
            <h2>${cur.id ? `Modifier : ${esc(cur.term)}` : 'Créer une notion'}</h2>
            <form id="term-form" class="admin-form-grid">
              <label>Terme technique (A)<input name="term" required value="${esc(cur.term)}"></label>
              <label>Slug (optionnel)<input name="slug" value="${esc(cur.slug)}" placeholder="auto"></label>
              <label class="full">Traduction française (B)<input name="translation_fr" required value="${esc(cur.translation_fr)}"></label>
              <label>Catégorie
                <select name="category_slug">${categories.map(c => `<option value="${esc(c.slug)}" ${cur.category_slug === c.slug ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>
              </label>
              <label>Niveau (I)
                <select name="level">${Object.entries(LEVEL_LABEL).map(([k, v]) => `<option value="${k}" ${cur.level === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
              </label>
              <label>Statut de workflow
                <select name="status">${Object.entries(PUB_LABEL).map(([k, v]) => `<option value="${k}" ${cur.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
              </label>
              <label>Parcours (csv)<input name="tracks" value="${esc((cur.tracks || []).join(', '))}" placeholder="frontend, fullstack"></label>
              <label class="full">Définition (C)<textarea class="champ" rows="2" name="definition" required>${esc(cur.definition)}</textarea></label>
              <label class="full">Explication approfondie (D)<textarea class="champ" rows="3" name="deep_explanation" required>${esc(cur.deep_explanation)}</textarea></label>
              <label class="full">Cas d’utilisation (E — 1 par ligne)<textarea class="champ" rows="3" name="use_cases">${esc((cur.use_cases || []).join('\n'))}</textarea></label>
              <label class="full">Exemple pratique / code (F)<textarea class="champ" rows="3" name="code_example" style="font-family:var(--mono);font-size:12.5px">${esc(cur.code_example || '')}</textarea></label>
              <label>Langage code<input name="code_lang" value="${esc(cur.code_lang || 'js')}"></label>
              <label>Leçons CMA (jours, csv)<input name="lesson_days" value="${esc((cur.lesson_days || []).join(', '))}" placeholder="8, 29, 64"></label>
              <label class="full">Technologies associées (G, csv)<input name="technologies" value="${esc((cur.technologies || []).join(', '))}"></label>
              <label class="full">Termes associés (H, slugs csv)<input name="related_slugs" value="${esc((cur.related_slugs || []).join(', '))}"></label>
              <label class="full">Alias de recherche (csv)<input name="aliases" value="${esc((cur.aliases || []).join(', '))}"></label>
              <label class="full">Question de vérification (J)<input name="quiz_question" value="${esc(cur.quiz_question || '')}"></label>
              <label class="full">Choix de réponse (1 par ligne)<textarea class="champ" rows="3" name="quiz_choices">${esc((cur.quiz_choices || []).join('\n'))}</textarea></label>
              <label>Indice bonne réponse (0 = 1re ligne)<input name="quiz_correct" type="number" min="0" value="${Number.isInteger(cur.quiz_correct) ? cur.quiz_correct : 0}"></label>
              <label>Explication du corrigé<input name="quiz_explanation" value="${esc(cur.quiz_explanation || '')}"></label>
              <div class="full rangee">
                <button type="submit">${cur.id ? 'Enregistrer les modifications' : 'Créer la notion'}</button>
                ${cur.id ? '<button type="button" class="sec" id="acancel">Annuler</button>' : ''}
              </div>
            </form>
          </section>
        </div>`;

        $('#aq', body).oninput = e => { searchQ = e.target.value; };
        $('#aq', body).onchange = draw;
        $('#astatus', body).onchange = e => { statusFilter = e.target.value; draw(); };
        $('#anew', body).onclick = () => { editing = null; draw(); };
        const acancel = $('#acancel', body);
        if (acancel) acancel.onclick = () => { editing = null; draw(); };

        $$('[data-edit]', body).forEach(b => { b.onclick = () => { editing = terms.find(x => x.id === Number(b.dataset.edit)); draw(); }; });
        $$('[data-pub]', body).forEach(b => { b.onclick = async () => { await api(`admin/vocab/terms/${b.dataset.pub}/status`, { status: 'published' }); indexCache = null; toast('Notion publiée.'); draw(); }; });
        $$('[data-unpub]', body).forEach(b => { b.onclick = async () => { await api(`admin/vocab/terms/${b.dataset.unpub}/status`, { status: 'draft' }); indexCache = null; toast('Notion repassée en brouillon.'); draw(); }; });
        $$('[data-arch]', body).forEach(b => { b.onclick = async () => { if (!confirm('Archiver cette notion ? L’historique des élèves est conservé.')) return; await apiReq(`admin/vocab/terms/${b.dataset.arch}`, 'DELETE'); indexCache = null; toast('Notion archivée.'); draw(); }; });

        $('#term-form', body).onsubmit = async e => {
          e.preventDefault();
          const f = e.target.elements;
          const payload = {
            term: f.term.value, slug: f.slug.value, translation_fr: f.translation_fr.value,
            category_slug: f.category_slug.value, level: f.level.value, status: f.status.value,
            tracks: f.tracks.value, definition: f.definition.value, deep_explanation: f.deep_explanation.value,
            use_cases: f.use_cases.value, code_example: f.code_example.value, code_lang: f.code_lang.value,
            lesson_days: f.lesson_days.value, technologies: f.technologies.value,
            related_slugs: f.related_slugs.value, aliases: f.aliases.value,
            quiz_question: f.quiz_question.value, quiz_choices: f.quiz_choices.value,
            quiz_correct: Number(f.quiz_correct.value), quiz_explanation: f.quiz_explanation.value,
          };
          try {
            if (cur.id) await apiReq(`admin/vocab/terms/${cur.id}`, 'PUT', payload);
            else await api('admin/vocab/terms', payload);
            indexCache = null;
            metaCache = null;
            editing = null;
            toast(cur.id ? 'Notion mise à jour.' : 'Notion créée.');
            draw();
          } catch (err) { fail(err); }
        };
      } else if (tab === 'categories') {
        body.innerHTML = `<div class="admin-dico-grid">
          <section class="bloc"><h2>Catégories existantes</h2><div class="admin-table-wrap"><table><thead><tr><th>Nom</th><th>Traduction</th><th>Notions</th></tr></thead><tbody>
            ${categories.map(c => `<tr><td><b>${esc(c.name)}</b><br><code class="petit">${esc(c.slug)}</code></td><td>${esc(c.name_fr)}</td><td>${c.count}</td></tr>`).join('')}
          </tbody></table></div></section>
          <section class="bloc"><h2>Ajouter / mettre à jour une catégorie</h2><form id="cat-form">
            <label>Nom anglais<input name="name" required></label>
            <label>Traduction française<input name="name_fr" required></label>
            <label>Slug (optionnel)<input name="slug"></label>
            <label>Description<textarea class="champ" rows="2" name="description"></textarea></label>
            <label>Ordre d’affichage<input name="sort_order" type="number" value="15"></label>
            <button type="submit">Enregistrer la catégorie</button>
          </form></section>
        </div>`;
        $('#cat-form', body).onsubmit = async e => {
          e.preventDefault();
          const f = e.target.elements;
          try {
            await api('admin/vocab/categories', { name: f.name.value, name_fr: f.name_fr.value, slug: f.slug.value, description: f.description.value, sort_order: Number(f.sort_order.value) });
            metaCache = null;
            toast('Catégorie enregistrée.');
            draw();
          } catch (err) { fail(err); }
        };
      } else {
        body.innerHTML = `<div class="admin-dico-grid">
          <section class="bloc"><h2>Parcours de vocabulaire</h2><div class="admin-table-wrap"><table><thead><tr><th>Nom</th><th>Track</th><th>Termes</th></tr></thead><tbody>
            ${paths.map(p => `<tr><td><b>${esc(p.name)}</b><br><small class="doux">${esc(p.description)}</small></td><td><code>${esc(p.track)}</code></td><td>${(p.term_slugs || []).length}</td></tr>`).join('')}
          </tbody></table></div></section>
          <section class="bloc"><h2>Créer / mettre à jour un parcours</h2><form id="path-form">
            <label>Nom du parcours<input name="name" required></label>
            <label>Slug (optionnel)<input name="slug"></label>
            <label>Spécialisation<select name="track">${['frontend', 'backend', 'fullstack', 'ai', 'data', 'devops'].map(t => `<option value="${t}">${t}</option>`).join('')}</select></label>
            <label>Description<textarea class="champ" rows="2" name="description"></textarea></label>
            <label>Slugs des notions (séparés par virgule)<textarea class="champ" rows="4" name="term_slugs" placeholder="html, css, api, endpoint"></textarea></label>
            <button type="submit">Enregistrer le parcours</button>
          </form></section>
        </div>`;
        $('#path-form', body).onsubmit = async e => {
          e.preventDefault();
          const f = e.target.elements;
          try {
            await api('admin/vocab/paths', { name: f.name.value, slug: f.slug.value, track: f.track.value, description: f.description.value, term_slugs: f.term_slugs.value });
            metaCache = null;
            toast('Parcours enregistré.');
            draw();
          } catch (err) { fail(err); }
        };
      }
    };

    await draw();
  }

  /* ==================== RITUEL QUOTIDIEN : NOTION DU JOUR & APRÈS LES 2 H ==================== */
  let dailyCache = null;
  let dailyLoadedAt = 0;

  async function loadDaily(force = false) {
    if (!token) return null;
    if (dailyCache && !force && Date.now() - dailyLoadedAt < 45_000) return dailyCache;
    try {
      dailyCache = await api('vocab/daily');
      dailyLoadedAt = Date.now();
      return dailyCache;
    } catch {
      return dailyCache;
    }
  }

  function renderDailyCardHTML(d, { afterTwoHours = false } = {}) {
    const t = d.daily_term;
    if (!t) return '';
    const doneToday = d.today.goal_done;
    const isFreeNow = afterTwoHours || d.practical.done;
    const intro = doneToday
      ? 'Objectif culture tech validé pour aujourd’hui. Continue sur ta lancée ou profite des bonus ci-dessous (hors compteur pratique).'
      : isFreeNow
        ? 'Tes 2 h pratiques du jour sont terminées — bravo ! Si tu as encore 5 minutes de libre, découvre et valide la notion du jour (hors compteur 2 h).'
        : 'Chaque jour, prends 5 minutes (en pause ou après tes 2 h) pour maîtriser une notion du métier grâce au dictionnaire.';

    return `
      <div class="rangee" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div style="min-width:0;flex:1">
          <div class="rangee" style="gap:6px;margin-bottom:6px">
            <span class="niv niv-debutant">Notion du jour</span>
            ${isFreeNow ? '<span class="vstat vstat-maitrise">Session libre · après tes 2 h</span>' : '<span class="vstat vstat-decouvert">Rituel 5 min</span>'}
            ${d.streak_days ? `<span class="vstat vstat-en_cours">Série : ${d.streak_days} jour${d.streak_days > 1 ? 's' : ''}</span>` : ''}
            ${doneToday ? '<span class="vstat vstat-maitrise">✓ Validée aujourd’hui</span>' : ''}
          </div>
          <h2 style="margin:4px 0 2px;font:600 20px var(--mono);color:var(--vert)">${esc(t.term)} <small class="doux" style="font-family:var(--texte-police);font-weight:400;font-size:14px">· ${esc(t.translation_fr)}</small></h2>
          <p class="doux petit" style="margin:0 0 8px">${esc(intro)}</p>
          <p style="margin:0 0 10px;font-size:14px">${esc(t.definition)}</p>
          <div class="chip-list" style="margin-bottom:10px">
            ${badgeNiveau(t.level)}
            ${t.category_name ? `<span class="tech-chip">${esc(t.category_name)}</span>` : ''}
            ${d.due_reviews ? `<a class="rel-chip" href="#dictionnaire/revisions">${d.due_reviews} révision${d.due_reviews > 1 ? 's' : ''} due${d.due_reviews > 1 ? 's' : ''}</a>` : ''}
          </div>
          ${(d.bonus_terms || []).length ? `<p class="doux petit" style="margin:0"><b>Bonus libre (verbe / acronyme / framework) :</b> ${d.bonus_terms.map(b => `<button type="button" class="rel-chip" data-daily-pick="${esc(b.slug)}">${esc(b.term)}</button>`).join(' ')}</p>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;min-width:190px">
          <button type="button" data-daily-pick="${esc(t.slug)}">${doneToday ? 'Revoir la notion' : 'Apprendre & valider →'}</button>
          <a class="btn sec" href="#dictionnaire/revisions" style="min-height:36px;font-size:13px">Défi 5 min (révisions)</a>
          <a class="btn sec" href="#frameworks" style="min-height:36px;font-size:13px">Cours Frameworks</a>
        </div>
      </div>`;
  }

  function bindDailyCardEvents(el) {
    $$('[data-daily-pick]', el).forEach(b => {
      b.onclick = () => openDrawer(b.dataset.dailyPick, { source: 'review' });
    });
  }

  async function injectDashboardDaily() {
    if (!token || location.hash && location.hash !== '#tableau') return;
    const flux = document.querySelector('#app .flux');
    if (!flux || document.getElementById('cma-daily-card')) return;
    const card = document.createElement('section');
    card.id = 'cma-daily-card';
    card.className = 'bloc';
    card.style.cssText = 'border-color:#2ee88f44;background:linear-gradient(155deg,#12221b,#151918)';
    card.innerHTML = '<p class="doux petit" style="margin:0">Chargement de ta notion du jour…</p>';
    flux.after(card);

    const d = await loadDaily(true);
    if (!card.isConnected) return;
    if (!d?.daily_term) { card.remove(); return; }
    card.innerHTML = renderDailyCardHTML(d, { afterTwoHours: d.practical.done });
    bindDailyCardEvents(card);
  }

  async function injectPostTwoHoursBanner(timerBar) {
    if (!token || document.getElementById('cma-post2h-card')) return;
    if (sessionStorage.getItem('cma_post2h_hide') === '1') return;
    const box = document.createElement('section');
    box.id = 'cma-post2h-card';
    box.className = 'bloc';
    box.style.cssText = 'border-color:#2ee88f66;background:linear-gradient(155deg,#10251c,#141a18);margin-bottom:12px';
    box.innerHTML = '<p class="doux petit" style="margin:0">Préparation de ta session libre dans le dictionnaire…</p>';
    const editeurBox = document.getElementById('editeur');
    if (editeurBox) editeurBox.before(box);
    else timerBar.after(box);

    const d = await loadDaily(true);
    if (!box.isConnected) return;
    if (!d?.daily_term) { box.remove(); return; }
    box.innerHTML = renderDailyCardHTML(d, { afterTwoHours: true })
      + '<p style="text-align:right;margin:8px 0 0"><button type="button" class="sec" data-hide-post2h style="min-height:30px;padding:0 12px;font-size:12px">Masquer pour cette session</button></p>';
    bindDailyCardEvents(box);
    $('[data-hide-post2h]', box).onclick = () => {
      try { sessionStorage.setItem('cma_post2h_hide', '1'); } catch { /* ignore */ }
      box.remove();
    };
  }

  function refreshDailyWidgets() {
    const dashCard = document.getElementById('cma-daily-card');
    if (dashCard) { dashCard.remove(); injectDashboardDaily(); }
    const postCard = document.getElementById('cma-post2h-card');
    const timerBar = document.querySelector('#editeur [data-etat="fini"]');
    if (postCard && timerBar) { postCard.remove(); injectPostTwoHoursBanner(timerBar); }
  }

  const dailyObserver = new MutationObserver(() => {
    if (!token) return;
    if (document.querySelector('#app .flux') && !document.getElementById('cma-daily-card')) {
      injectDashboardDaily();
    }
    const finishedBar = document.querySelector('#editeur [data-etat="fini"]');
    if (finishedBar && !document.getElementById('cma-post2h-card')) {
      injectPostTwoHoursBanner(finishedBar);
    }
  });
  const appRoot = document.getElementById('app');
  if (appRoot) dailyObserver.observe(appRoot, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-etat'] });

  return {
    loadIndex,
    loadDaily,
    openDrawer,
    closeDrawer,
    viewDictionnaire,
    viewCommunication,
    viewAdminDico,
    badgeNiveau,
    badgeStatut,
  };
})();

window.Dico = Dico;
window.ouvrirFicheTerme = (slugOrQuery, opts) => Dico.openDrawer(slugOrQuery, opts);
