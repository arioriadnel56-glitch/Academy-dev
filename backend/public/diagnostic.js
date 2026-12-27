// « Lire les erreurs » : repère les fautes HTML/CSS et traduit les erreurs JavaScript.
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const OPTIONAL = new Set(['p', 'li', 'html', 'head', 'body']);

function diagnose(code) {
  const found = [];
  const lineAt = i => code.slice(0, i).split('\n').length;
  const blank = s => s.replace(/[^\n]/g, ' ');

  const open = code.lastIndexOf('<!--');
  if (open >= 0 && code.indexOf('-->', open) < 0) found.push([lineAt(open), 'Commentaire <!-- jamais refermé : ajoute -->. Tout ce qui suit est ignoré.']);

  const html = code.replace(/<!--[\s\S]*?(-->|$)/g, blank)
    .replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, o, t, inner, c) => o + blank(inner) + c);
  const stack = [];
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^'"<>])*)(>?)/g)) {
    const [, close, name, attrs, end] = m;
    const tag = name.toLowerCase(), line = lineAt(m.index);
    if (!end) { found.push([line, `La balise <${tag}> n’est pas terminée : il manque « > » ou un guillemet.`]); continue; }
    if (VOID.has(tag) || attrs.trim().endsWith('/')) continue;
    if (!close) { stack.push([tag, line]); continue; }
    const i = stack.map(s => s[0]).lastIndexOf(tag);
    if (i < 0) { found.push([line, `</${tag}> ferme une balise qui n’a pas été ouverte.`]); continue; }
    for (const [t, l] of stack.splice(i + 1)) if (!OPTIONAL.has(t)) found.push([l, `<${t}> n’est jamais fermée : ajoute </${t}>.`]);
    stack.pop();
  }
  for (const [t, l] of stack) if (!OPTIONAL.has(t)) found.push([l, `<${t}> n’est jamais fermée : ajoute </${t}>.`]);

  for (const m of code.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const first = lineAt(m.index + m[0].indexOf('>') + 1);
    const css = m[1].replace(/\/\*[\s\S]*?\*\//g, blank);
    const diff = (css.match(/{/g) || []).length - (css.match(/}/g) || []).length;
    if (diff > 0) found.push([first, 'CSS : il manque une accolade fermante }.']);
    if (diff < 0) found.push([first, 'CSS : il y a une accolade } en trop.']);
    const lines = css.split('\n');
    lines.forEach((text, i) => {
      if (!/^\s*-{0,2}[a-z][a-z-]*\s*:\s*[^;{},(]+(\([^;{}]*\))?\s*$/i.test(text)) return;
      const next = lines.slice(i + 1).find(x => x.trim());
      if (next && /^\s*-{0,2}[a-z][a-z-]*\s*:\s/i.test(next)) found.push([first + i, 'CSS : point-virgule « ; » oublié à la fin de la ligne.']);
    });
  }
  const unique = new Map(found.map(f => [f.join('|'), f])); // pas deux fois le même message
  return [...unique.values()].sort((a, b) => a[0] - b[0]);
}

const JS_MESSAGES = [
  [/(\S+) is not defined/, m => `« ${m[1]} » n’existe pas. Vérifie l’orthographe (les majuscules comptent) ou déclare-le avec const ou let avant de l’utiliser.`],
  [/Cannot read propert(y|ies) of (null|undefined)/, () => 'Tu demandes quelque chose à un élément introuvable. Vérifie l’id dans getElementById, et place le <script> après l’élément.'],
  [/Cannot set propert(y|ies) of (null|undefined)/, () => 'Tu modifies un élément introuvable. Vérifie l’id, et place le <script> après l’élément.'],
  [/Assignment to constant variable/, () => 'Tu changes la valeur d’une const. Déclare-la avec let si elle doit changer.'],
  [/(\S+) is not a function/, m => `« ${m[1]} » n’est pas une fonction. Vérifie son nom, et que tu ne l’as pas remplacée par une autre valeur.`],
  [/has already been declared/, () => 'Ce nom est déclaré deux fois. Garde un seul let ou const.'],
  [/Unexpected end of input/, () => 'Le code s’arrête trop tôt : il manque une accolade }, une parenthèse ) ou un crochet ] à la fin.'],
  [/missing \) after argument list/, () => 'Il manque une parenthèse ) ou une virgule dans les arguments, ou un guillemet n’est pas fermé.'],
  [/Invalid or unexpected token/, () => 'Un guillemet n’est pas refermé, ou un caractère comme « ’ » a été copié depuis un traitement de texte.'],
  [/Unexpected (token|identifier|string)/, () => 'Quelque chose n’est pas à sa place. Regarde juste avant : virgule, parenthèse, accolade ou guillemet oublié.'],
  [/QRCode/, () => 'La bibliothèque QR code n’est pas chargée. Vérifie ta balise <script src="…qrcode.min.js">.'],
];
function explainJs(message) {
  const hit = JS_MESSAGES.find(([re]) => re.test(message));
  return hit ? hit[1](message.match(hit[0])) : 'Lis le type d’erreur, puis regarde la ligne indiquée et celle juste avant.';
}

// Utilisé aussi par le serveur (vérification automatique).
if (typeof module !== 'undefined') module.exports = { diagnose, explainJs };
