// Vérification automatique des exercices. Utilisé par le navigateur ET par le serveur.
// Un contrôle = [ce que l'élève doit faire, expression régulière, minimum d'occurrences, options de l'expression]
(function (root) {
  // Les commentaires ne comptent pas : on ne valide pas un exercice "en commentaire".
  const stripComments = (code, lang = 'html') => {
    if (lang === 'texte') return code;
    if (lang === 'python') return code.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*$/gm, (m, texte) => texte || '');
    if (lang === 'sql') return code.replace(/('(?:''|[^'])*')|--.*$|\/\*[\s\S]*?(\*\/|$)/gm, (m, texte) => texte || '');
    return code
      .replace(/<!--[\s\S]*?(-->|$)/g, '')
      .replace(/\/\*[\s\S]*?(\*\/|$)/g, '')
      .replace(/(^|[^:"'\\])\/\/.*$/gm, '$1');
  };

  /* ---------- projets : chaque point est cherché là où il doit être, et on dit ce qui manque ---------- */
  const OU = { html: 'dans ta page HTML', css: 'dans ton CSS (entre <style> et </style>)', js: 'dans ton JavaScript', 'html js': 'dans ta page' };
  const SCRIPT = /(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi;
  const STYLE = /(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>)/gi;
  const executable = ouvrante => {
    const type = ouvrante.match(/\stype\s*=\s*["']?([^"'\s>]+)/i);
    return !type || /javascript|^module$/i.test(type[1]);
  };
  // La page découpée en trois : le HTML (sans le contenu des scripts, des styles et des <template>), le CSS, le JavaScript.
  function zones(code) {
    const page = stripComments(code, 'html').replace(/<template\b[\s\S]*?<\/template\s*>/gi, '');
    const html = page.replace(SCRIPT, '$1$3').replace(STYLE, '$1$3');
    const css = [...page.matchAll(STYLE)].map(m => m[2])
      .concat([...html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map(m => (m[1] || m[2] || '') + ';')).join('\n');
    const js = [...page.matchAll(SCRIPT)].filter(m => executable(m[1])).map(m => m[2]).join('\n;\n');
    return { html, css, js };
  }
  const elements = (html, balise) => [...html.matchAll(new RegExp(`<${balise}(?=[\\s/>])([^>]*)>([\\s\\S]*?)</${balise}\\s*>`, 'gi'))];
  // Une balise vide ne compte pas : il faut un texte, une image ou un champ à l'intérieur.
  const rempli = ([, attributs, dedans], lettres) => /<(img|svg|canvas|video|audio|iframe|input|table)\b/i.test(dedans)
    || /(aria-label|title)\s*=\s*["']\s*[^"'\s]/i.test(attributs)
    || dedans.replace(/<[^>]*>/g, ' ').replace(/&#?\w+;/g, 'x').replace(/\s+/g, ' ').trim().length >= lettres;

  // Renvoie null si le point est réussi, sinon la phrase qui dit précisément ce qui manque.
  function manque([, motif, min = 1, drapeaux = 'gi', regle], code) {
    const z = zones(String(code));
    let texte = regle.zone.split(' ').map(n => z[n]).join('\n');
    if (regle.sansVides) texte = texte.replace(/function\s*\w*\s*\([^()]*\)\s*\{\s*\}/g, '').replace(/(\([^()]*\)|\b\w+)\s*=>\s*\{\s*\}/g, '');
    const compter = t => (t.match(new RegExp(motif, drapeaux)) || []).length;
    if (regle.chacune) {
      const absentes = regle.chacune.filter(b => !new RegExp(`<${b}[\\s/>]`, 'i').test(z.html));
      if (absentes.length) return `Il manque : ${absentes.map(b => `<${b}>`).join(', ')}.`;
      const vides = regle.chacune.filter(b => !elements(z.html, b).some(e => rempli(e, 2)));
      return vides.length ? `${vides.map(b => `<${b}>`).join(', ')} : c’est vide, écris quelque chose dedans.` : null;
    }
    const n = compter(texte);
    if (n < min) {
      if (regle.sansVides) return `Tu en as ${n}, il en faut au moins ${min} (un bloc vide ne compte pas).`;
      const ailleurs = compter(String(code)) >= min;
      if (min > 1) return `Tu en as ${n}, il en faut au moins ${min}.${ailleurs ? ' Ce qui est en commentaire ou au mauvais endroit ne compte pas.' : ''}`;
      return ailleurs ? `C’est écrit en commentaire ou au mauvais endroit : il faut le mettre ${OU[regle.zone]}.`
        : regle.aide || `Je ne le trouve pas ${OU[regle.zone]}.`;
    }
    if (regle.pleins) {
      const [balise, nombre, lettres] = regle.pleins;
      const bons = elements(z.html, balise).filter(e => rempli(e, lettres)).length;
      if (bons < nombre) return `Il faut ${nombre} <${balise}> avec un vrai contenu (au moins ${lettres} caractères de texte, ou une image) : tu en as ${bons}.`;
    }
    if (regle.image && !(z.html.match(/<img\b[^>]*>/gi) || []).some(i => /\salt\s*=\s*"[^"]{5,}"/i.test(i) && /\ssrc\s*=\s*["']?\s*[^"'\s>]/i.test(i))) {
      return 'Ton image décrite n’a pas d’adresse : ajoute src="…" pour qu’elle s’affiche.';
    }
    return null;
  }

  const passes = (controle, code, lang) => controle[4] ? !manque(controle, code)
    : (stripComments(String(code), lang).match(new RegExp(controle[1], controle[3] || 'gi')) || []).length >= (controle[2] === undefined ? 1 : controle[2]);
  const api = { passes, stripComments, manque };
  if (typeof module !== 'undefined') module.exports = api;
  else Object.assign(root, api);
})(this);
