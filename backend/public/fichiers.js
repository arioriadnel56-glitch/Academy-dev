// L'espace de travail d'un exercice : dossiers, fichiers, commandes du terminal et assemblage.
// Aucune dépendance à la page, pour pouvoir le tester avec Node (test/verifier-terminal.js).
(function (root) {
  const ENTREES = { html: 'index.html', python: 'main.py', sql: 'requetes.sql', texte: 'document.md' };
  const MAX_ENTREES = 100, MAX_TAILLE = 150000;

  /* ---------- chemins ---------- */
  // Un espace = { f: { chemin: contenu }, d: [dossiers] }. '' désigne la racine.
  const a = (objet, cle) => Object.prototype.hasOwnProperty.call(objet, cle);
  const estFichier = (e, p) => a(e.f, p);
  const estDossier = (e, p) => p === '' || e.d.includes(p);
  const existe = (e, p) => estFichier(e, p) || estDossier(e, p);
  const dossierDe = p => p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '';
  const nomDe = p => p.slice(p.lastIndexOf('/') + 1);
  const joindre = (x, y) => x ? `${x}/${y}` : y;
  const dedans = (p, dossier) => p === dossier || p.startsWith(dossier + '/');
  const afficher = p => p ? '~/' + p : '~';

  function resoudre(cwd, saisie) {
    const depuisRacine = saisie.startsWith('/') || saisie === '~' || saisie.startsWith('~/');
    const parts = depuisRacine || !cwd ? [] : cwd.split('/');
    for (const x of saisie.replace(/^~/, '').split('/')) {
      if (x === '..') parts.pop();
      else if (x && x !== '.') parts.push(x);
    }
    return parts.join('/');
  }

  const nomValide = n => /^[\p{L}\p{N}._ -]{1,60}$/u.test(n) && n === n.trim() && !['.', '..', '__proto__'].includes(n);

  function verifierPlace(e, p, contenu = '') {
    if (!nomValide(nomDe(p))) throw new Error(`« ${nomDe(p)} » n’est pas un nom accepté (lettres, chiffres, point, tiret).`);
    if (!estDossier(e, dossierDe(p))) throw new Error(`Le dossier ${afficher(dossierDe(p))} n’existe pas.`);
    if (!existe(e, p) && Object.keys(e.f).length + e.d.length >= MAX_ENTREES) throw new Error('Trop de fichiers dans cet espace (100 au maximum).');
    const total = Object.entries(e.f).reduce((n, [k, v]) => n + (k === p ? 0 : v.length), contenu.length);
    if (total > MAX_TAILLE) throw new Error('L’espace est plein : supprime des fichiers.');
  }

  /* ---------- opérations ---------- */
  function ecrire(e, p, contenu) {
    if (estDossier(e, p)) throw new Error(`${afficher(p)} est un dossier.`);
    verifierPlace(e, p, contenu);
    e.f[p] = contenu;
  }
  function creerDossier(e, p, parents = false) {
    if (parents && dossierDe(p) && !estDossier(e, dossierDe(p))) creerDossier(e, dossierDe(p), true);
    if (parents && estDossier(e, p)) return;
    if (existe(e, p)) throw new Error(`${nomDe(p) || '~'} existe déjà.`);
    verifierPlace(e, p);
    e.d.push(p);
  }
  function supprimer(e, p, recursif = false) {
    if (p === '') throw new Error('La racine de l’espace ne peut pas être supprimée.');
    if (estFichier(e, p)) return void delete e.f[p];
    if (!estDossier(e, p)) throw new Error(`${p} : aucun fichier ni dossier de ce nom.`);
    const contenu = [...Object.keys(e.f), ...e.d].some(x => x !== p && dedans(x, p));
    if (contenu && !recursif) throw new Error(`${p} n’est pas vide (rm -r pour tout supprimer).`);
    for (const x of Object.keys(e.f)) if (dedans(x, p)) delete e.f[x];
    e.d = e.d.filter(x => !dedans(x, p));
  }
  // Copie ou déplace. Si la destination est un dossier existant, on range dedans.
  function copier(e, de, vers, deplacer = false) {
    if (!existe(e, de) || de === '') throw new Error(`${de || '~'} : aucun fichier ni dossier de ce nom.`);
    const cible = estDossier(e, vers) ? joindre(vers, nomDe(de)) : vers;
    if (cible === de) throw new Error('La source et la destination sont identiques.');
    if (estDossier(e, de) && dedans(cible, de)) throw new Error('Un dossier ne peut pas aller dans lui-même.');
    if (estFichier(e, de)) {
      ecrire(e, cible, e.f[de]);
      if (deplacer) delete e.f[de];
      return cible;
    }
    if (existe(e, cible)) throw new Error(`${cible} existe déjà.`);
    verifierPlace(e, cible);
    const sous = e.d.filter(x => dedans(x, de)), fichiers = Object.keys(e.f).filter(x => dedans(x, de));
    const copie = { f: { ...e.f }, d: [...e.d] };
    for (const x of sous) copie.d.push(cible + x.slice(de.length));
    for (const x of fichiers) copie.f[cible + x.slice(de.length)] = e.f[x];
    if (deplacer) supprimer(copie, de, true);
    if (Object.keys(copie.f).length + copie.d.length > MAX_ENTREES || Object.values(copie.f).join('').length > MAX_TAILLE) throw new Error('L’espace est plein : supprime des fichiers.');
    e.f = copie.f;
    e.d = copie.d;
    return cible;
  }
  const trier = l => l.sort((x, y) => x.localeCompare(y, 'fr'));
  const lister = (e, p) => ({
    dossiers: trier(e.d.filter(x => dossierDe(x) === p).map(nomDe)),
    fichiers: trier(Object.keys(e.f).filter(x => dossierDe(x) === p).map(nomDe)),
  });

  /* ---------- terminal ---------- */
  // Découpe une ligne en mots et opérateurs, en respectant les guillemets.
  function decouper(ligne) {
    const jetons = [];
    let mot = null, i = 0;
    const finir = () => { if (mot !== null) jetons.push({ mot }); mot = null; };
    while (i < ligne.length) {
      const c = ligne[i], deux = ligne.slice(i, i + 2);
      if (/\s/.test(c)) { finir(); i++; }
      else if (deux === '&&' || deux === '>>') { finir(); jetons.push({ op: deux }); i += 2; }
      else if (';|>'.includes(c)) { finir(); jetons.push({ op: c }); i++; }
      else if (c === '"' || c === "'") {
        let j = i + 1, texte = '';
        while (j < ligne.length && ligne[j] !== c) {
          if (c === '"' && ligne[j] === '\\' && '"\\'.includes(ligne[j + 1])) j++;
          texte += ligne[j++];
        }
        if (j >= ligne.length) throw new Error('Un guillemet n’est pas refermé.');
        mot = (mot || '') + texte;
        i = j + 1;
      } else { mot = (mot || '') + c; i++; }
    }
    finir();
    return jetons;
  }

  // « *.css » -> les fichiers qui correspondent.
  function etendre(e, cwd, mot) {
    if (!/[*?]/.test(mot)) return [mot];
    const coupe = mot.lastIndexOf('/') + 1, debut = mot.slice(0, coupe);
    const motif = new RegExp('^' + mot.slice(coupe).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
    const { dossiers, fichiers } = lister(e, resoudre(cwd, debut || '.'));
    const trouves = [...dossiers, ...fichiers].filter(n => motif.test(n) && (!n.startsWith('.') || mot.slice(coupe).startsWith('.')));
    return trouves.length ? trouves.map(n => debut + n) : [mot];
  }

  const AIDE = `Commandes disponibles :
  pwd                 où suis-je ?
  ls [-a] [-l]        voir les fichiers
  cd dossier          entrer (cd .. pour sortir)
  mkdir dossier       créer un dossier
  touch fichier       créer un fichier vide
  code fichier        l’ouvrir dans l’éditeur
  cat fichier         l’afficher
  echo texte > f      écrire dans un fichier (>> pour ajouter)
  cp source cible     copier (-r pour un dossier)
  mv source cible     déplacer ou renommer
  rm fichier          supprimer (-r pour un dossier)
  tree                voir toute l’arborescence
  node fichier.js     lancer du JavaScript
  python fichier.py   lancer du Python
  sql fichier.sql     lancer des requêtes SQL
  valider             envoyer ton travail à la vérification
  clear, history      nettoyer l’écran, revoir les commandes
Touches : ↑ ↓ pour l’historique, Tab pour compléter un nom.`;
  const COMMANDES = 'aide help pwd ls cd mkdir touch code open cat echo cp mv rm rmdir tree node python python3 sql sqlite3 valider clear cls history'.split(' ');

  /**
   * Exécute une ligne. `etat` = { espace, cwd, ancien, historique }.
   * `io` = { ouvrir(chemin), effacer(), valider(), lancer({ type, chemin, entree }) -> { out, err } }
   * `ecran(texte, classe)` reçoit ce qui doit s'afficher.
   */
  async function executer(etat, ligne, io, ecran) {
    let jetons;
    try { jetons = decouper(ligne); } catch (err) { return ecran(err.message, 'err'); }
    // Suites séparées par « ; » ou « && », chacune pouvant contenir des « | ».
    const suites = [{ lien: ';', tubes: [{ mots: [] }] }];
    for (let i = 0; i < jetons.length; i++) {
      const j = jetons[i], suite = suites.at(-1), cmd = suite.tubes.at(-1);
      if ('mot' in j) cmd.mots.push(j.mot);
      else if (j.op === ';' || j.op === '&&') suites.push({ lien: j.op, tubes: [{ mots: [] }] });
      else if (j.op === '|') suite.tubes.push({ mots: [] });
      else {
        if (!jetons[i + 1] || !('mot' in jetons[i + 1])) return ecran(`Il manque un nom de fichier après « ${j.op} ».`, 'err');
        cmd.vers = { op: j.op, fichier: jetons[++i].mot };
      }
    }
    let reussi = true;
    for (const { lien, tubes } of suites) {
      if (lien === '&&' && !reussi) break;
      let entree;
      reussi = true;
      for (let i = 0; i < tubes.length; i++) {
        const sortie = [];
        try {
          await une(etat, tubes[i].mots, { io, entree, ecrit: t => sortie.push(t), erreur: t => { reussi = false; ecran(t, 'err'); } });
          const texte = sortie.join('\n');
          const { vers } = tubes[i];
          if (vers) {
            const p = resoudre(etat.cwd, vers.fichier);
            const avant = vers.op === '>>' && estFichier(etat.espace, p) ? etat.espace.f[p] : '';
            ecrire(etat.espace, p, avant + (sortie.length ? texte + '\n' : ''));
          } else if (i === tubes.length - 1 && sortie.length) ecran(texte);
          entree = vers ? '' : texte;
        } catch (err) {
          reussi = false;
          ecran(err.message, 'err');
          break;
        }
      }
    }
  }

  async function une(etat, mots, { io, entree, ecrit, erreur }) {
    if (!mots.length) return;
    const [nom, ...bruts] = mots, e = etat.espace;
    const args = nom === 'echo' ? bruts : bruts.flatMap(m => etendre(e, etat.cwd, m));
    const options = args.filter(x => /^-[a-zA-Z]+$/.test(x)).join('');
    const cibles = args.filter(x => !/^-[a-zA-Z]+$/.test(x));
    const chemin = x => resoudre(etat.cwd, x);
    const besoin = n => { if (cibles.length < n) throw new Error(`${nom} : il manque un nom. Tape « aide ».`); };

    switch (nom) {
      case 'aide': case 'help': return ecrit(AIDE);
      case 'pwd': return ecrit(afficher(etat.cwd));
      case 'cd': {
        const cible = cibles[0] === '-' ? etat.ancien || '' : cibles.length ? chemin(cibles[0]) : '';
        if (!estDossier(e, cible)) throw new Error(`cd : ${cibles[0]} : ${estFichier(e, cible) ? 'c’est un fichier, pas un dossier' : 'aucun dossier de ce nom'}.`);
        etat.ancien = etat.cwd;
        etat.cwd = cible;
        return;
      }
      case 'ls': {
        const liste = cibles.length ? cibles : ['.'];
        for (const x of liste) {
          const p = chemin(x);
          if (estFichier(e, p)) { ecrit(x); continue; }
          if (!estDossier(e, p)) { erreur(`ls : ${x} : aucun fichier ni dossier de ce nom.`); continue; }
          const { dossiers, fichiers } = lister(e, p);
          const vus = [...dossiers.map(d => d + '/'), ...fichiers].filter(n => options.includes('a') || !n.startsWith('.'));
          if (liste.length > 1) ecrit(x + ' :');
          if (options.includes('l')) vus.forEach(n => ecrit(`${String(n.endsWith('/') ? '-' : e.f[joindre(p, n)].length).padStart(6)}  ${n}`));
          else if (vus.length) ecrit(vus.join('  '));
        }
        return;
      }
      case 'mkdir':
        besoin(1);
        for (const x of cibles) creerDossier(e, chemin(x), options.includes('p'));
        return;
      case 'touch':
        besoin(1);
        for (const x of cibles) if (!existe(e, chemin(x))) ecrire(e, chemin(x), '');
        return;
      case 'cat':
        if (!cibles.length) return entree === undefined ? besoin(1) : ecrit(entree);
        for (const x of cibles) {
          if (!estFichier(e, chemin(x))) { erreur(`cat : ${x} : ${estDossier(e, chemin(x)) ? 'c’est un dossier' : 'aucun fichier de ce nom'}.`); continue; }
          ecrit(e.f[chemin(x)].replace(/\n$/, ''));
        }
        return;
      case 'echo': {
        const interpreter = args[0] === '-e';
        const texte = (interpreter ? args.slice(1) : args).join(' ');
        return ecrit(interpreter ? texte.replace(/\\n/g, '\n').replace(/\\t/g, '\t') : texte);
      }
      case 'rm':
        besoin(1);
        for (const x of cibles) {
          const p = chemin(x);
          if (!existe(e, p)) { if (!options.includes('f')) erreur(`rm : ${x} : aucun fichier ni dossier de ce nom.`); continue; }
          if (estDossier(e, p) && !/r/i.test(options)) throw new Error(`rm : ${x} est un dossier : ajoute -r.`);
          if (p && dedans(etat.cwd, p)) throw new Error('Tu es dans ce dossier : sors-en d’abord avec cd ..');
          supprimer(e, p, true);
        }
        return;
      case 'rmdir':
        besoin(1);
        for (const x of cibles) {
          if (!estDossier(e, chemin(x))) throw new Error(`rmdir : ${x} n’est pas un dossier.`);
          if (chemin(x) && dedans(etat.cwd, chemin(x))) throw new Error('Tu es dans ce dossier : sors-en d’abord avec cd ..');
          supprimer(e, chemin(x));
        }
        return;
      case 'mv': case 'cp': {
        besoin(2);
        const vers = chemin(cibles.at(-1)), sources = cibles.slice(0, -1);
        if (sources.length > 1 && !estDossier(e, vers)) throw new Error(`${nom} : la destination doit être un dossier.`);
        for (const x of sources) {
          const de = chemin(x);
          if (nom === 'cp' && estDossier(e, de) && !/r/i.test(options)) throw new Error(`cp : ${x} est un dossier : ajoute -r.`);
          if (nom === 'mv' && de && dedans(etat.cwd, de)) throw new Error('Tu es dans ce dossier : sors-en d’abord avec cd ..');
          copier(e, de, vers, nom === 'mv');
        }
        return;
      }
      case 'tree': {
        const depart = cibles.length ? chemin(cibles[0]) : etat.cwd;
        if (!estDossier(e, depart)) throw new Error('tree : aucun dossier de ce nom.');
        ecrit(afficher(depart));
        const branche = (p, marge) => {
          const { dossiers, fichiers } = lister(e, p);
          const tous = [...dossiers.map(n => [n, true]), ...fichiers.map(n => [n, false])];
          tous.forEach(([n, dossier], i) => {
            const fin = i === tous.length - 1;
            ecrit(`${marge}${fin ? '└── ' : '├── '}${n}${dossier ? '/' : ''}`);
            if (dossier) branche(joindre(p, n), marge + (fin ? '    ' : '│   '));
          });
        };
        return branche(depart, '');
      }
      case 'code': case 'open': {
        besoin(1);
        const p = chemin(cibles[0]);
        if (estDossier(e, p)) throw new Error(`${nom} : ${cibles[0]} est un dossier. Entre dedans avec cd.`);
        if (!estFichier(e, p)) ecrire(e, p, '');
        return io.ouvrir(p);
      }
      case 'node': case 'python': case 'python3': case 'sql': case 'sqlite3': {
        besoin(1);
        const p = chemin(cibles[0]);
        if (!estFichier(e, p)) throw new Error(`${nom} : ${cibles[0]} : aucun fichier de ce nom.`);
        const type = nom === 'node' ? 'js' : nom.startsWith('python') ? 'python' : 'sql';
        const r = await io.lancer({ type, chemin: p, entree });
        if (r.out) ecrit(r.out);
        if (r.err) erreur(r.err);
        return;
      }
      case 'history': return ecrit(etat.historique.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join('\n'));
      case 'clear': case 'cls': return io.effacer();
      case 'valider': return io.valider();
      case 'nano': case 'vim': case 'vi': return erreur(`Ici, ouvre le fichier dans l’éditeur avec : code ${bruts[0] || 'fichier'}`);
      case 'npm': case 'npx': case 'pip': case 'git': return erreur(`${nom} n’est pas disponible dans ce terminal.`);
      default: return erreur(`${nom} : commande introuvable. Tape « aide ».`);
    }
  }

  // Complétion avec Tab : renvoie la nouvelle ligne et, s'il y a plusieurs choix, leur liste.
  function completer(e, cwd, ligne) {
    const dernier = ligne.match(/[^\s>|;&]*$/)[0], avant = ligne.slice(0, ligne.length - dernier.length);
    let choix, debut = '';
    if (/(^|[;|&])\s*$/.test(avant)) choix = COMMANDES.filter(c => c.startsWith(dernier));
    else {
      const coupe = dernier.lastIndexOf('/') + 1;
      debut = dernier.slice(0, coupe);
      const { dossiers, fichiers } = lister(e, resoudre(cwd, debut || '.'));
      choix = [...dossiers.map(n => n + '/'), ...fichiers].filter(n => n.startsWith(dernier.slice(coupe)));
    }
    if (!choix.length) return { ligne };
    let commun = choix[0];
    for (const c of choix) while (!c.startsWith(commun)) commun = commun.slice(0, -1);
    const fini = choix.length === 1 && !commun.endsWith('/') ? ' ' : '';
    return { ligne: avant + debut + commun + fini, choix: choix.length > 1 ? choix : null };
  }

  /* ---------- assemblage : ce qui est vérifié et affiché ---------- */
  // Le fichier principal : celui du dossier où l'on travaille, sinon le plus proche de la racine.
  function choisirEntree(e, lang, actif = '') {
    const nom = ENTREES[lang], ext = nom.slice(nom.lastIndexOf('.'));
    for (let d = actif ? dossierDe(actif) : ''; ; d = dossierDe(d)) {
      if (estFichier(e, joindre(d, nom))) return joindre(d, nom);
      if (!d) break;
    }
    if (actif.endsWith(ext) && estFichier(e, actif)) return actif;
    const profondeur = p => p.split('/').length;
    return Object.keys(e.f).filter(p => p.endsWith(ext)).sort((x, y) => profondeur(x) - profondeur(y) || x.localeCompare(y, 'fr'))[0] || null;
  }

  const attribut = (balise, nom) => { const m = balise.match(new RegExp(`\\s${nom}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? m[1] ?? m[2] ?? m[3] : null; };

  // Recolle dans la page les fichiers CSS et JavaScript de l'élève.
  // `garder` : la balise d'origine reste (pour la vérification) ; sinon elle est remplacée (pour l'aperçu).
  function assemblerPage(e, chemin, garder) {
    const source = e.f[chemin], base = dossierDe(chemin);
    let code = '', fin = '';
    const carte = [[chemin, 1]], carteFin = [];
    const ajouter = (texte, fichier, premiere, fixe) => {
      let n = 0;
      for (const c of texte) if (c === '\n') { n++; carte.push([fichier, fixe ? premiere : premiere + n]); }
      code += texte;
    };
    const commentaires = [...source.matchAll(/<!--[\s\S]*?(-->|$)/g)].map(m => [m.index, m.index + m[0].length]);
    let lu = 0, ligne = 1;
    const copier = jusqua => {
      const morceau = source.slice(lu, jusqua);
      ajouter(morceau, chemin, ligne, false);
      ligne += morceau.split('\n').length - 1;
      lu = jusqua;
    };
    for (const m of source.matchAll(/<link\b[^>]*>|<script\b[^>]*>\s*<\/script>/gi)) {
      if (commentaires.some(([x, y]) => m.index >= x && m.index < y)) continue;
      const balise = m[0], css = /^<link/i.test(balise);
      const lien = attribut(balise, css ? 'href' : 'src');
      if (!lien || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(lien) || (css && !/stylesheet/i.test(attribut(balise, 'rel') || ''))) continue;
      let cible;
      try { cible = resoudre(base, decodeURI(lien.split(/[?#]/)[0])); } catch { continue; }
      if (!estFichier(e, cible)) continue;
      copier(m.index);
      const nom = css ? 'style' : 'script';
      const type = !css && /module/i.test(attribut(balise, 'type') || '') ? ' type="module"' : '';
      const contenu = e.f[cible].replace(new RegExp(`</(${nom})`, 'gi'), '<\\/$1');
      const ouverture = `<${nom}${type} data-de="${lien.replace(/"/g, '&quot;')}">\n`;
      // Un script « defer » doit attendre que la page existe : on le met à la fin dans l'aperçu.
      if (!garder && !css && (/\sdefer\b/i.test(balise) || type)) {
        carteFin.push(...(ouverture + contenu + '\n</script>\n').split('\n').slice(0, -1).map((_, i) => [cible, Math.max(1, i)]));
        fin += ouverture + contenu + '\n</script>\n';
      } else {
        ajouter(ouverture, cible, 1, true);
        ajouter(contenu, cible, 1, false);
        ajouter(`\n</${nom}>`, chemin, ligne, true);
      }
      if (garder) copier(m.index + balise.length);
      else { ligne += balise.split('\n').length - 1; lu = m.index + balise.length; }
    }
    copier(source.length);
    if (fin) {
      const corps = code.toLowerCase().lastIndexOf('</body>');
      const place = corps < 0 ? code.length : corps;
      const rang = code.slice(0, place).split('\n').length - 1;
      carte.splice(rang, 0, ...carteFin);
      code = code.slice(0, place) + fin + code.slice(place);
    }
    return { code, carte };
  }

  function construire(e, lang, actif) {
    const chemin = choisirEntree(e, lang, actif);
    if (!chemin) return null;
    const source = e.f[chemin];
    const lignesDe = (p, n) => Array.from({ length: n }, (_, i) => [p, i + 1]);
    let code = source, carte = lignesDe(chemin, source.split('\n').length), apercu = source, carteApercu = carte;
    if (lang === 'html') {
      ({ code, carte } = assemblerPage(e, chemin, true));
      ({ code: apercu, carte: carteApercu } = assemblerPage(e, chemin, false));
    } else if (lang === 'python') {
      // Les modules importés par le programme principal comptent dans la vérification.
      const vus = new Set([chemin]), file = [source];
      while (file.length) {
        for (const m of file.shift().matchAll(/^[ \t]*(?:from|import)[ \t]+([A-Za-z_]\w*)/gm)) {
          const p = joindre(dossierDe(chemin), m[1] + '.py');
          if (vus.has(p) || !estFichier(e, p)) continue;
          vus.add(p);
          file.push(e.f[p]);
          const entete = `\n\n# --- ${m[1]}.py ---\n`;
          code += entete + e.f[p];
          carte = [...carte, [p, 1], [p, 1], ...lignesDe(p, e.f[p].split('\n').length)];
        }
      }
    }
    return { chemin, source, code, carte, apercu, carteApercu, fichiers: lister(e, dossierDe(chemin)).fichiers, tous: { f: { ...e.f }, d: [...e.d] } };
  }

  // L'inverse : retrouve les fichiers à partir d'un code déjà assemblé (projet final, autre appareil).
  function eclater(code, lang) {
    const e = { f: {}, d: [] };
    const ranger = (p, contenu) => {
      const parts = p.split('/');
      if (!parts.every(nomValide)) return;
      for (let i = 1; i < parts.length; i++) { const d = parts.slice(0, i).join('/'); if (!e.d.includes(d)) e.d.push(d); }
      e.f[p] = contenu;
    };
    let principal = code;
    if (lang === 'html') {
      principal = code.replace(/<(style|script)\b[^>]*\sdata-de="([^"]*)"[^>]*>\n([\s\S]*?)\n<\/\1>/g, (_, nom, lien, contenu) => {
        ranger(resoudre('', lien.split(/[?#]/)[0]), contenu);
        return '';
      });
    } else if (lang === 'python') {
      const [debut, ...modules] = code.split(/\n\n# --- ([A-Za-z_]\w*\.py) ---\n/);
      principal = debut;
      for (let i = 0; i < modules.length; i += 2) ranger(modules[i], modules[i + 1]);
    }
    e.f[ENTREES[lang]] = principal;
    return e;
  }

  // Retire les renvois vers des fichiers déjà recollés (pour afficher un code enregistré).
  const sansRenvois = code => String(code).replace(/(<(style|script)\b[^>]*\sdata-de="[^"]*"[^>]*>[\s\S]*?<\/\2>)(<link\b[^>]*>|<script\b[^>]*>\s*<\/script>)/gi, '$1');

  const api = { ENTREES, resoudre, dossierDe, nomDe, joindre, dedans, afficher, estFichier, estDossier, lister, ecrire, creerDossier, supprimer, copier, decouper, executer, completer, choisirEntree, construire, eclater, sansRenvois };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Fichiers = api;
})(this);
