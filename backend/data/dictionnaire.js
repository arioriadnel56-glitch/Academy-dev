// Catalogue principal du Developer Dictionary :
// - 15 catégories industrielles (incluant Verbes techniques, Acronymes tech & Frameworks)
// - 7 parcours de vocabulaire par spécialisation
// - 139 fiches pédagogiques complètes (structure A à J)

const part1 = require('./dictionnaire-part1');
const part2 = require('./dictionnaire-part2');
const verbes = require('./dictionnaire-verbes');
const acronymesFw = require('./dictionnaire-acronymes-fw');

const CATEGORIES = [
  { slug: 'frontend', name: 'Frontend Development', name_fr: 'Développement Frontend', icon: 'layout', sort_order: 1, description: 'HTML, CSS, JavaScript, DOM, mise en page adaptative et gestion d’état côté client.' },
  { slug: 'backend', name: 'Backend Development', name_fr: 'Développement Backend', icon: 'server', sort_order: 2, description: 'Serveurs, middlewares, opérations CRUD, configuration, ORM et injection de dépendances.' },
  { slug: 'database', name: 'Database Engineering', name_fr: 'Bases de données', icon: 'db', sort_order: 3, description: 'Modélisation SQL, requêtes, clés, jointures, indexation et transactions ACID.' },
  { slug: 'architecture', name: 'Software Architecture', name_fr: 'Architecture logicielle', icon: 'layers', sort_order: 4, description: 'Abstraction, encapsulation, design patterns, microservices, scalabilité et cache.' },
  { slug: 'devops', name: 'DevOps & Cloud Computing', name_fr: 'DevOps & Cloud', icon: 'cloud', sort_order: 5, description: 'CI/CD, conteneurisation, observabilité, répartition de charge et Infrastructure as Code.' },
  { slug: 'ai-ml', name: 'Artificial Intelligence & Machine Learning', name_fr: 'IA & Machine Learning', icon: 'cpu', sort_order: 6, description: 'Prompt engineering, embeddings, RAG, inférence de modèles et mesure de latence.' },
  { slug: 'cybersecurity', name: 'Cybersecurity', name_fr: 'Cybersécurité', icon: 'shield', sort_order: 7, description: 'Authentification, autorisation, hachage, validation des entrées, XSS/SQLi, OAuth/JWT et Zero Trust.' },
  { slug: 'networking', name: 'Networking & Infrastructure', name_fr: 'Réseaux & Infrastructure', icon: 'globe', sort_order: 8, description: 'Navigateur, HTTP/HTTPS, DNS et reverse proxy.' },
  { slug: 'software-engineering', name: 'Software Engineering', name_fr: 'Génie logiciel', icon: 'code', sort_order: 9, description: 'Fondamentaux de programmation, logique, structures de données, tests unitaires et refactorisation.' },
  { slug: 'ui-ux', name: 'UI/UX Design', name_fr: 'Design UI/UX', icon: 'palette', sort_order: 10, description: 'Composants d’interface (ex. Date Picker), accessibilité numérique et systèmes de design.' },
  { slug: 'api-integrations', name: 'API & Integrations', name_fr: 'API & Intégrations', icon: 'plug', sort_order: 11, description: 'API REST, endpoints, requêtes/réponses HTTP, payloads, JSON, webhooks et API Gateway.' },
  { slug: 'tools', name: 'Development Tools & Technologies', name_fr: 'Outils & Technologies', icon: 'tool', sort_order: 12, description: 'Console, débogage méthodique, Git, commits et branches de développement.' },
  { slug: 'action-verbs', name: 'Developer Action Verbs', name_fr: 'Verbes techniques essentiels', icon: 'verb', sort_order: 13, description: 'Verbes d’action incontournables en code review, doc et stand-up (parse, serialize, scaffold, lint, mock, rebase, deploy…).' },
  { slug: 'tech-acronyms', name: 'Tech Acronyms', name_fr: 'Acronymes de la tech', icon: 'acronym', sort_order: 14, description: 'Acronymes et numéronymes à comprendre immédiatement (CORS, CSRF, SSR, SSG, PWA, MVC, MVT, SOLID, DRY, SaaS, SemVer…).' },
  { slug: 'frameworks', name: 'Frameworks & Libraries', name_fr: 'Frameworks & Bibliothèques', icon: 'boxes', sort_order: 15, description: 'Django, FastAPI, Flask, React, Vue, Angular, Next.js, Express, Laravel, Spring Boot et frameworks mobiles.' },
];

const PATHS = [
  {
    slug: 'parcours-frontend',
    name: 'Spécialisation Frontend',
    track: 'frontend',
    sort_order: 1,
    description: 'Maîtrise du vocabulaire interface, du HTML/CSS jusqu’à la gestion d’état et aux systèmes de design.',
    term_slugs: ['html', 'css', 'element', 'attribute', 'semantic-html', 'flexbox', 'responsive', 'date-picker', 'ui-component', 'accessibility', 'javascript', 'dom', 'state-management', 'asynchronous-programming', 'design-system', 'react', 'vue', 'nextjs'],
  },
  {
    slug: 'parcours-backend',
    name: 'Spécialisation Backend & Données',
    track: 'backend',
    sort_order: 2,
    description: 'Comprendre le serveur, les API REST, la modélisation PostgreSQL, la sécurité et l’architecture backend.',
    term_slugs: ['server', 'sql-table', 'primary-key', 'foreign-key', 'select-query', 'crud', 'join-sql', 'api', 'rest-api', 'endpoint', 'http-request', 'http-response', 'payload', 'json', 'middleware', 'authentication', 'authorization', 'environment-variables', 'input-validation', 'xss-sqli', 'orm', 'database-index', 'acid-transaction', 'dependency-injection', 'django', 'expressjs', 'fastapi'],
  },
  {
    slug: 'parcours-fullstack',
    name: 'Spécialisation Full Stack (CMA)',
    track: 'fullstack',
    sort_order: 3,
    description: 'Progression alignée sur les 90 jours : du niveau débutant jusqu’aux notions professionnelles.',
    term_slugs: ['variable', 'function', 'syntax', 'condition', 'loop', 'array', 'object', 'browser', 'console', 'debugging', 'git', 'commit', 'api', 'endpoint', 'middleware', 'json', 'authentication', 'authorization', 'state-management', 'asynchronous-programming', 'abstraction', 'encapsulation', 'design-patterns', 'scalability', 'caching', 'ci-cd', 'observability', 'webhook'],
  },
  {
    slug: 'parcours-ai',
    name: 'Spécialisation IA & Data',
    track: 'ai',
    sort_order: 4,
    description: 'Socle Python/données et vocabulaire clé des systèmes d’IA modernes en production.',
    term_slugs: ['variable', 'function', 'array', 'object', 'json', 'sql-table', 'select-query', 'api', 'fastapi', 'etl', 'prompt-engineering', 'embeddings-rag', 'database-index', 'model-inference', 'observability', 'containerization'],
  },
  {
    slug: 'parcours-devops',
    name: 'Spécialisation DevOps & Cloud',
    track: 'devops',
    sort_order: 5,
    description: 'Réseaux, déploiement automatisé, conteneurs, observabilité et sécurité d’infrastructure.',
    term_slugs: ['git', 'git-branch', 'environment-variables', 'http-https', 'dns', 'ssh', 'tls-ssl', 'rate-limiting', 'oauth-jwt', 'ci-cd', 'containerization', 'observability', 'load-balancing', 'reverse-proxy', 'api-gateway', 'infrastructure-as-code', 'distributed-systems', 'zero-trust', 'provision', 'rollback'],
  },
  {
    slug: 'parcours-verbes-dev',
    name: 'Verbes essentiels du développeur',
    track: 'fullstack',
    sort_order: 6,
    description: 'Tous les verbes d’action employés dans les documentations, revues de code, réunions et CV techniques.',
    term_slugs: verbes.map(v => v.slug),
  },
  {
    slug: 'parcours-acronymes-frameworks',
    name: 'Acronymes & Frameworks indispensables',
    track: 'fullstack',
    sort_order: 7,
    description: 'Décoder les acronymes incontournables et maîtriser la transition vers les frameworks (Django, React, FastAPI, Express…).',
    term_slugs: ['url-uri', 'cli-gui', 'ide-sdk', 'cdn', 'spa', 'ssr-ssg', 'pwa', 'cors', 'csrf', 'mvc', 'mvt', 'solid', 'dry-kiss-yagni', 'framework-vs-library', 'django', 'fastapi', 'flask', 'react', 'vue', 'nextjs', 'expressjs', 'laravel', 'spring-boot'],
  },
];

const TERMS = [...part1, ...part2, ...verbes, ...acronymesFw];

module.exports = { CATEGORIES, PATHS, TERMS };
