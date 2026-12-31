// Le serveur doit démarrer : un fichier cassé ou écrasé est repéré avant le déploiement.
process.env.DATABASE_URL ||= 'postgresql://test:test@localhost:1/test';
process.env.JWT_SECRET ||= 'x'.repeat(48);
require('../api/index.js');
console.log('Démarrage du serveur : correct.');
