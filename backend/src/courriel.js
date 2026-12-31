// L'administrateur envoie le code depuis sa propre boîte Gmail (GMAIL_USER et GMAIL_APP_PASSWORD).
const nodemailer = require('nodemailer');

const pret = () => !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

async function envoyerCode({ email, nom, code }) {
  const boite = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD.replace(/\s/g, '') },
    connectionTimeout: 8000,
  });
  await boite.sendMail({
    from: { name: 'Code Master Academy', address: process.env.GMAIL_USER },
    to: email,
    subject: 'Ton code Code Master Academy',
    text: `Bonjour ${nom},\n\nTon code pour choisir un nouveau mot de passe : ${code}\n\nIl marche une seule fois, pendant 24 heures.\n${process.env.APP_URL || ''}\n\nSi tu n’as rien demandé, ignore ce message. Ne donne ce code à personne.`,
  });
}

module.exports = { pret, envoyerCode };
