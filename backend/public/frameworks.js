/* Cours dédié : Passer aux Frameworks (comprendre, choisir, démarrer et utiliser un framework).
   Module autonome dans l'esprit d'Atelier GitHub et Lire les erreurs :
   connecté au Developer Dictionary, indépendant du compteur pratique de 2 h et des 90 jours. */

function coursFrameworks() {
  const FRAMEWORKS_LIST = [
    {
      group: 'frontend', slug: 'react', name: 'React', lang: 'JavaScript / TypeScript', style: 'Bibliothèque UI / écosystème',
      bestFor: 'Interfaces interactives, tableaux de bord, SaaS, réutilisation mobile (React Native).',
      start: 'npm create vite@latest mon-app -- --template react',
    },
    {
      group: 'frontend', slug: 'vue', name: 'Vue.js', lang: 'JavaScript / TypeScript', style: 'Framework progressif',
      bestFor: 'Transition fluide depuis HTML/CSS/JS, apps métier claires, composants `.vue`.',
      start: 'npm create vite@latest mon-app -- --template vue',
    },
    {
      group: 'frontend', slug: 'angular', name: 'Angular', lang: 'TypeScript', style: 'Framework complet',
      bestFor: 'Grandes équipes, applications d’entreprise structurées (banque, ERP).',
      start: 'npx @angular/cli new mon-app',
    },
    {
      group: 'fullstack', slug: 'nextjs', name: 'Next.js', lang: 'React + TypeScript', style: 'Méta-framework Full Stack',
      bestFor: 'Applications web complètes avec SEO, SSR, SSG et routes API intégrées.',
      start: 'npx create-next-app@latest mon-app',
    },
    {
      group: 'backend-js', slug: 'expressjs', name: 'Express.js', lang: 'Node.js (JS/TS)', style: 'Framework minimaliste',
      bestFor: 'API REST rapides, apprentissage backend en JS (utilisé par CMA).',
      start: 'npm init -y && npm install express',
    },
    {
      group: 'backend-py', slug: 'django', name: 'Django', lang: 'Python', style: 'Batteries included (MVT)',
      bestFor: 'Plateformes complètes, SaaS, admin intégré, ORM et sécurité prêts à l’emploi.',
      start: 'pip install django && django-admin startproject mon_site',
    },
    {
      group: 'backend-py', slug: 'fastapi', name: 'FastAPI', lang: 'Python', style: 'API moderne asynchrone',
      bestFor: 'API rapides, services IA / Machine Learning, documentation Swagger automatique.',
      start: 'pip install fastapi uvicorn',
    },
    {
      group: 'backend-py', slug: 'flask', name: 'Flask', lang: 'Python', style: 'Micro-framework',
      bestFor: 'Comprendre le web Python sans surcharge, prototypes rapides (PoC).',
      start: 'pip install flask',
    },
    {
      group: 'backend-other', slug: 'laravel', name: 'Laravel', lang: 'PHP 8+', style: 'Batteries included (MVC)',
      bestFor: 'Applications métier, e-commerce, API PHP élégantes avec Eloquent et Artisan.',
      start: 'composer create-project laravel/laravel mon-app',
    },
    {
      group: 'backend-other', slug: 'spring-boot', name: 'Spring Boot', lang: 'Java / Kotlin', style: 'Framework entreprise',
      bestFor: 'Microservices critiques, systèmes bancaires et projets fortement typés.',
      start: 'https://start.spring.io (Spring Initializr)',
    },
    {
      group: 'mobile', slug: 'flutter-react-native', name: 'Flutter / React Native', lang: 'Dart / JS-TS', style: 'Mobile multiplateforme',
      bestFor: 'Créer une app Android et iOS avec une seule base de code.',
      start: 'flutter create mon_app  /  npx create-expo-app mon-app',
    },
  ];

  const PREREQS = [
    ['HTML & CSS maîtrisés', 'Structure sémantique, formulaires, Flexbox/Grid, responsive design.'],
    ['JavaScript moderne (ES6+)', 'const/let, fonctions fléchées, map/filter, destructuring, modules import/export, async/await & fetch.'],
    ['Python solide (si Django / FastAPI / Flask)', 'Fonctions, listes/dictionnaires, classes (POO), décorateurs (@) et annotations de type.'],
    ['HTTP, API REST & JSON', 'Méthodes GET/POST/PUT/DELETE, codes 200/400/401/403/404/500, headers et payload JSON.'],
    ['Bases de données SQL', 'Tables, clés primaires/étrangères, SELECT/JOIN, validation des entrées.'],
    ['Git & Terminal (CLI)', 'cd, ls, installation de paquets, git status/add/commit/branch, fichier .env.'],
  ];

  const QUIZ = [
    {
      q: '1. Quelle différence principale sépare un framework d’une bibliothèque ?',
      choices: [
        'Avec une bibliothèque ton code garde le contrôle et l’appelle ; avec un framework c’est le framework qui appelle ton code (Inversion de Contrôle).',
        'Une bibliothèque ne contient jamais de JavaScript.',
        'Un framework ne peut pas utiliser de base de données.',
      ],
      good: 0,
      why: 'On parle d’Inversion de Contrôle (IoC) : le framework définit l’architecture et le cycle de vie.',
    },
    {
      q: '2. Quelle affirmation sur Django est correcte ?',
      choices: [
        'C’est un acronyme signifiant Database Java Application Network Global Object.',
        'Ce n’est pas un acronyme : c’est un framework web Python « batteries included » nommé en hommage au guitariste Django Reinhardt.',
        'C’est un outil CSS concurrent de Flexbox.',
      ],
      good: 1,
      why: 'Django repose sur le patron MVT (Model-View-Template) et inclut ORM, admin, auth, migrations et protections XSS/CSRF/SQLi.',
    },
    {
      q: '3. Quand est-il vraiment pertinent de passer du code vanilla à un framework ?',
      choices: [
        'Dès le premier jour, avant même de comprendre ce qu’est une variable ou le DOM.',
        'Dès que l’on maîtrise les bases du langage/HTTP et que la complexité (état UI, routes, auth, migrations, travail en équipe) le justifie.',
        'Uniquement pour changer la couleur d’un paragraphe.',
      ],
      good: 1,
      why: 'Les frameworks accélèrent les projets réels, mais sans les bases ils deviennent une boîte noire difficile à déboguer.',
    },
    {
      q: '4. Quel framework Python est le plus adapté pour servir un modèle IA avec validation automatique et doc OpenAPI/Swagger ?',
      choices: ['FastAPI', 'Uniquement HTML', 'CSS Grid'],
      good: 0,
      why: 'FastAPI exploite les type hints Python + Pydantic pour valider les requêtes et générer `/docs` automatiquement.',
    },
    {
      q: '5. Quand ton frontend React (port 5173) appelle ton API Express/FastAPI (port 4310), quel mécanisme doit être configuré côté serveur ?',
      choices: ['CORS (Cross-Origin Resource Sharing)', 'SMTP', 'Le nom de la police monospace'],
      good: 0,
      why: 'Sans en-tête CORS autorisant l’origine du frontend, le navigateur bloque la lecture de la réponse API.',
    },
  ];

  let groupFilter = 'all';
  const prereqKey = `fw_prereq:${S.user?.id || 0}`;
  let checkedPrereqs = [];
  try { checkedPrereqs = JSON.parse(store.get(prereqKey) || '[]'); } catch { checkedPrereqs = []; }

  const draw = () => {
    const shown = groupFilter === 'all' ? FRAMEWORKS_LIST : FRAMEWORKS_LIST.filter(f => f.group === groupFilter);

    app.innerHTML = `
      <header class="tete">
        <div>
          <h1>Cours : Passer aux Frameworks</h1>
          <p class="doux">Comprendre ce qu’est un framework, savoir quand y aller, choisir le bon outil et démarrer un vrai projet de bout en bout.</p>
        </div>
        <a class="btn sec" href="#dictionnaire">Ouvrir le Developer Dictionary →</a>
      </header>

      <div class="avis">
        <b>Comment utiliser ce cours :</b> clique sur n’importe quelle pastille technique (ex. <button type="button" class="rel-chip" data-fw-term="django">Django</button> <button type="button" class="rel-chip" data-fw-term="framework-vs-library">Framework vs Library</button> <button type="button" class="rel-chip" data-fw-term="mvt">MVT</button> <button type="button" class="rel-chip" data-fw-term="cors">CORS</button>) pour ouvrir sa fiche complète sans quitter le cours. Ce module est indépendant du compteur pratique de 2 h.
      </div>

      <section class="bloc">
        <h2>1. Qu’est-ce qu’un framework (et différence avec une bibliothèque) ?</h2>
        <p>En programmation, une <b>bibliothèque</b> (library) est une boîte à outils ciblée : <b>ton code reste chef d’orchestre</b> et appelle une fonction quand il en a besoin (ex. <code>bcrypt.hash()</code>).</p>
        <p>Un <b>framework</b> (cadriciel) fournit un <b>plan d’architecture complet</b> : conventions de dossiers, routage, sécurité, cycle de vie. C’est <b>le framework qui appelle ton code</b> aux bons moments — on appelle ce principe l’<b>Inversion de Contrôle (IoC)</b>.</p>
        <pre class="ex"><code>// Bibliothèque : TU appelles la fonction
const hash = await bcrypt.hash(motDePasse, 12);

// Framework (Express / Django / FastAPI) : LE FRAMEWORK appelle ta fonction sur la route
app.get("/api/cours", (req, res) => res.json(listeCours));</code></pre>
        <div class="chip-list">
          <button type="button" class="rel-chip" data-fw-term="framework-vs-library">Framework vs Library</button>
          <button type="button" class="rel-chip" data-fw-term="dependency-injection">Dependency Injection</button>
          <button type="button" class="rel-chip" data-fw-term="abstraction">Abstraction</button>
        </div>
      </section>

      <section class="bloc">
        <h2>2. Quand passer du « vanilla » aux frameworks ?</h2>
        <p>Ne saute pas sur un framework trop tôt : les frameworks amplifient ce que tu sais déjà. Tu es prêt à y aller dès que tu observes ces signaux :</p>
        <ul>
          <li><b>Frontend :</b> ton fichier JS accumule des centaines de <code>querySelector</code>, de mises à jour manuelles du DOM et de bugs d’état désynchronisé.</li>
          <li><b>Backend :</b> tu dois gérer routage, authentification, rôles, migrations SQL, protection CSRF/XSS/SQLi et validation de données sans tout réinventer à la main.</li>
          <li><b>Équipe & maintenance :</b> plusieurs développeurs doivent suivre la même structure de projet, testable et documentée.</li>
        </ul>
      </section>

      <section class="bloc">
        <h2>3. Checklist des prérequis avant d’ouvrir un framework</h2>
        <p class="doux petit">Coche ce que tu maîtrises déjà (sauvegardé localement dans ton navigateur) :</p>
        <div id="fw-prereqs">
          ${PREREQS.map(([titre, desc], i) => `
            <label style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:var(--carte);border:1px solid var(--ligne);cursor:pointer;margin-bottom:8px">
              <input type="checkbox" data-pre="${i}" ${checkedPrereqs.includes(i) ? 'checked' : ''} style="margin-top:3px">
              <span><b>${esc(titre)}</b><br><small class="doux" style="font-weight:400">${esc(desc)}</small></span>
            </label>`).join('')}
        </div>
        <p class="petit" id="fw-pre-stat"></p>
      </section>

      <section class="bloc">
        <h2>Zoom : Qu’est-ce que Django ?</h2>
        <p>Beaucoup de débutants pensent que <b>Django</b> est un acronyme. <b>Faux !</b> Django est un <b>framework web Python</b> open source nommé en hommage au guitariste de jazz <b>Django Reinhardt</b> (le « D » est muet en anglais : <i>JANG-oh</i>).</p>
        <p>Sa philosophie est <b>« batteries included »</b> (piles incluses) : dès l’installation, il fournit un <b>ORM</b> (base de données en classes Python), des <b>migrations</b>, un <b>panneau d’administration généré automatiquement</b>, l’<b>authentification</b> et des protections natives contre SQLi, XSS et CSRF.</p>
        <pre class="ex"><code># Architecture MVT de Django
Navigateur -> urls.py (routage framework)
           -> views.py (logique Python = "View")
           -> models.py (données ORM = "Model")
           -> template.html (rendu HTML = "Template")</code></pre>
        <div class="chip-list">
          <button type="button" class="rel-chip" data-fw-term="django">Fiche complète Django</button>
          <button type="button" class="rel-chip" data-fw-term="mvt">Architecture MVT</button>
          <button type="button" class="rel-chip" data-fw-term="orm">ORM</button>
          <button type="button" class="rel-chip" data-fw-term="csrf">CSRF</button>
          <button type="button" class="rel-chip" data-fw-term="migrate">Migrate</button>
        </div>
      </section>

      <section class="bloc">
        <h2>4. Panorama des frameworks et comment choisir</h2>
        <div class="dico-filtre-chips">
          ${[
            ['all', 'Tous'],
            ['frontend', 'Frontend'],
            ['fullstack', 'Full Stack'],
            ['backend-js', 'Backend JS'],
            ['backend-py', 'Backend Python'],
            ['backend-other', 'PHP / Java'],
            ['mobile', 'Mobile'],
          ].map(([k, label]) => `<button type="button" data-fg="${k}" class="${groupFilter === k ? 'actif' : ''}">${label}</button>`).join('')}
        </div>
        <div class="dico-grid">
          ${shown.map(f => `<article class="term-card" data-fw-term="${esc(f.slug)}" tabindex="0" role="button">
            <div class="term-card-head">
              <div><h3>${esc(f.name)}</h3><p class="fr">${esc(f.lang)} · ${esc(f.style)}</p></div>
            </div>
            <p class="def">${esc(f.bestFor)}</p>
            <pre class="ex" style="font-size:11.5px;padding:8px 10px;margin:4px 0 0"><code>${esc(f.start)}</code></pre>
          </article>`).join('')}
        </div>
      </section>

      <section class="bloc">
        <h2>5. Comment démarrer et utiliser un framework (méthode universelle en 8 étapes)</h2>
        <ol>
          <li><b>Préparer le runtime :</b> installer Node.js LTS (pour JS/TS) ou Python 3.11+ avec environnement virtuel <code>venv</code> (pour Django/FastAPI/Flask).</li>
          <li><b>Scaffolder le projet :</b> utiliser la commande officielle (<button type="button" class="rel-chip" data-fw-term="scaffold">scaffold</button>) pour créer l’arborescence propre.</li>
          <li><b>Lire l’arborescence avant de coder :</b> repérer le point d’entrée (<code>main.js</code>, <code>server.js</code>, <code>urls.py</code>), les routes, les vues/composants, les modèles et le fichier de configuration.</li>
          <li><b>Configurer les variables d’environnement :</b> placer les clés, URL de BDD et ports dans <code>.env</code> (jamais sur Git !).</li>
          <li><b>Construire une verticale complète (MVP CRUD) :</b> 1 route API → 1 table/modèle → 1 écran qui affiche, crée, modifie et supprime.</li>
          <li><b>Relier frontend et backend :</b> utiliser <code>fetch()</code> côté client et configurer <button type="button" class="rel-chip" data-fw-term="cors">CORS</button> côté serveur si les ports/domaines diffèrent.</li>
          <li><b>Tester, linter et sécuriser :</b> lancer les tests unitaires, le <button type="button" class="rel-chip" data-fw-term="lint">linting</button>, et valider chaque entrée côté serveur.</li>
          <li><b>Builder et déployer :</b> exécuter le build de production, appliquer les <button type="button" class="rel-chip" data-fw-term="migrate">migrations</button> et <button type="button" class="rel-chip" data-fw-term="deploy">déployer</button> via CI/CD.</li>
        </ol>
      </section>

      <section class="bloc">
        <h2>6. Comparer un même endpoint dans 3 frameworks backend</h2>
        <div class="grille">
          <div>
            <h3>Express.js (Node.js)</h3>
            <pre class="ex"><code>app.get("/api/ping", (req, res) => {
  res.json({ ok: true, stack: "Express" });
});</code></pre>
          </div>
          <div>
            <h3>FastAPI (Python)</h3>
            <pre class="ex"><code>@app.get("/api/ping")
async def ping():
    return {"ok": True, "stack": "FastAPI"}</code></pre>
          </div>
          <div>
            <h3>Django (Python)</h3>
            <pre class="ex"><code>def ping(request):
    return JsonResponse({"ok": True, "stack": "Django"})</code></pre>
          </div>
        </div>
        <p class="doux petit">Les concepts fondamentaux (requête HTTP, réponse JSON, routage, validation, base de données) ne changent jamais — seule la syntaxe du framework change.</p>
      </section>

      <section class="bloc">
        <h2>7. Pièges fréquents à éviter</h2>
        <div class="grille">
          <div class="erreur"><b>Vouloir tout apprendre en même temps</b><div>Choisis <b>un seul</b> framework frontend et <b>un seul</b> backend, puis construis une vraie application CRUD complète avant d’en comparer un autre.</div></div>
          <div class="erreur"><b>Copier des tutoriels sans lire la doc officielle</b><div>Les tutoriels vieillissent vite (versions majeures <button type="button" class="rel-chip" data-fw-term="semver">SemVer</button>). Garde toujours la documentation officielle ouverte.</div></div>
          <div class="erreur"><b>Oublier la sécurité côté serveur</b><div>Un framework aide, mais il faut toujours valider les entrées, gérer les permissions (401/403) et garder les secrets hors de Git.</div></div>
          <div class="erreur"><b>Rester bloqué en « tutorial hell »</b><div>Dès le premier « Hello World » qui tourne, adapte le projet à ton propre besoin (gestion de contacts, réservations, quiz, notes).</div></div>
        </div>
      </section>

      <section class="bloc fiche-quiz">
        <h2>8. Vérifie que tu as compris le cours</h2>
        <form id="fw-quiz">
          ${QUIZ.map((item, idx) => `
            <fieldset>
              <legend>${esc(item.q)}</legend>
              ${item.choices.map((c, j) => `<label><input type="radio" name="fwq${idx}" value="${j}" required><span>${esc(c)}</span></label>`).join('')}
              <div class="fiche-quiz-res" id="fw-res-${idx}" hidden></div>
            </fieldset>`).join('')}
          <button type="submit">Corriger mon quiz</button>
          <p id="fw-score" style="margin-top:12px"></p>
        </form>
      </section>`;

    const updatePreStat = () => {
      const el = $('#fw-pre-stat');
      if (!el) return;
      const n = checkedPrereqs.length;
      el.innerHTML = n === PREREQS.length
        ? '<span class="vstat vstat-maitrise">✓ Tous les prérequis sont cochés : tu es prêt à lancer ton premier projet framework !</span>'
        : `<span class="doux">${n} / ${PREREQS.length} prérequis validés.</span>`;
    };
    updatePreStat();

    $$('[data-pre]').forEach(cb => {
      cb.onchange = () => {
        const i = Number(cb.dataset.pre);
        if (cb.checked && !checkedPrereqs.includes(i)) checkedPrereqs.push(i);
        if (!cb.checked) checkedPrereqs = checkedPrereqs.filter(x => x !== i);
        store.set(prereqKey, JSON.stringify(checkedPrereqs));
        updatePreStat();
      };
    });

    $$('[data-fg]').forEach(b => { b.onclick = () => { groupFilter = b.dataset.fg; draw(); }; });
    $$('[data-fw-term]').forEach(el => {
      const open = () => window.ouvrirFicheTerme?.(el.dataset.fwTerm, { source: 'lesson' });
      el.onclick = open;
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    });

    const form = $('#fw-quiz');
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();
        let score = 0;
        QUIZ.forEach((item, idx) => {
          const picked = Number($(`[name=fwq${idx}]:checked`, form)?.value ?? -1);
          const ok = picked === item.good;
          if (ok) score++;
          const box = $(`#fw-res-${idx}`, form);
          box.hidden = false;
          box.className = 'fiche-quiz-res ' + (ok ? 'ok' : 'ko');
          box.innerHTML = `<b>${ok ? 'Exact !' : 'À revoir.'}</b> ${esc(item.why)}`;
        });
        const out = $('#fw-score', form);
        out.innerHTML = `<span class="vstat ${score >= 4 ? 'vstat-maitrise' : 'vstat-en_cours'}">Résultat : ${score} / ${QUIZ.length}</span> ${score === QUIZ.length ? 'Bravo, passe maintenant à un mini-projet CRUD avec le framework de ton choix !' : ''}`;
      };
    }
  };

  draw();
}

window.coursFrameworks = coursFrameworks;
