// Corrections chiffrées (AES-256-GCM). La clé CORRECTIONS_KEY n'est jamais dans le dépôt.
const c = require('crypto'), fs = require('fs'), F = require('path').join(__dirname, '../data/corrections.enc');
const cle = () => c.createHash('sha256').update(process.env.CORRECTIONS_KEY || '').digest();
exports.fermer = o => { const iv = c.randomBytes(12), x = c.createCipheriv('aes-256-gcm', cle(), iv), d = Buffer.concat([x.update(JSON.stringify(o)), x.final()]); fs.writeFileSync(F, Buffer.concat([iv, x.getAuthTag(), d])); };
exports.ouvrir = () => { try { const b = fs.readFileSync(F), x = c.createDecipheriv('aes-256-gcm', cle(), b.subarray(0, 12)); x.setAuthTag(b.subarray(12, 28)); return JSON.parse(Buffer.concat([x.update(b.subarray(28)), x.final()])); } catch { return {}; } };
