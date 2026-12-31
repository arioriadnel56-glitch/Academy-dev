// Jugement automatique d'un projet : mêmes règles que les leçons (voir verifier.js).
const { verifier } = require('./verifier');

const verifierProjet = ({ code, depart = '', checks = [] }) => verifier({ code, depart, checks, lang: 'html' });

module.exports = { verifierProjet };
