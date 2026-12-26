const SETUP="CREATE TABLE clients(id INTEGER,nom TEXT,ville TEXT);INSERT INTO clients VALUES(1,'Koffi','Cotonou'),(2,'Afi','Cotonou'),(3,'Awa','Porto-Novo');CREATE TABLE commandes(id INTEGER,client_id INTEGER,montant INTEGER);INSERT INTO commandes VALUES(1,1,3000),(2,2,8000),(3,2,4000),(4,3,7000);";
const CLAIR={Python:'Programmer, c’est écrire une recette que l’ordinateur suit ligne par ligne. Une variable garde un ingrédient, if choisit, for répète. Après « : », on décale de 4 espaces.',
JavaScript:'HTML construit la maison, CSS la peint, JavaScript fait marcher les interrupteurs : il réagit aux clics et calcule dans la page.',
SQL:'Une base de données ressemble à un classeur de tableaux. SQL est la question posée : quelles colonnes (SELECT), dans quel tableau (FROM), quelles lignes (WHERE).'};
// [titre, consigne, départ, sortie attendue, écriture demandée]
const EX={Python:[
['Saluer avec une variable','Affichez Bonjour Awa en utilisant la variable nom.','nom = "Awa"\n','Bonjour Awa','print\\([^)]*nom\\b'],
['Calculer un prix TTC','La TVA est de 18 %. Affichez le prix TTC arrondi avec round().','prix_ht = 10000\n','11800','prix_ht\\s*\\*'],
['Pair ou impair','% donne le reste d’une division. Selon n, affichez pair ou impair.','n = 7\n','impair','if[\\s\\S]*%'],
['Somme de 1 à 100','Partez de total et ajoutez chaque nombre dans une boucle.','total = 0\n','5050','\\b(for|while)\\b'],
['Le plus grand, sans max()','Gardez en mémoire le plus grand nombre vu en parcourant la liste.','notes = [12, 18, 9]\n','18','^(?![\\s\\S]*max\\()[\\s\\S]*for']],
JavaScript:[
['Une phrase avec des valeurs','Affichez Awa a 22 ans avec un texte entre accents graves.','const prenom = "Awa";\nconst age = 22;\n','Awa a 22 ans','\\$\\{'],
['Garder les nombres pairs','filter() garde les éléments qui passent le test. Affichez le nouveau tableau.','const nombres = [1,2,3,4,5,6];\n','[2,4,6]','filter'],
['Total du panier','reduce() transforme une liste en une seule valeur. Affichez le total.','const prix = [500,1500,3000];\n','5000','reduce']],
SQL:[
['Les clients de Cotonou','Affichez leurs noms par ordre alphabétique. Table clients(id, nom, ville).','SELECT ','Afi\nKoffi','where[\\s\\S]*order\\s+by'],
['Compter','Combien de commandes dépassent 3500 ? Table commandes(id, client_id, montant).','SELECT ','3','count'],
['Total par client','Affichez nom et total dépensé, du plus grand au plus petit.','SELECT ','Afi | 12000\nAwa | 7000\nKoffi | 3000','join[\\s\\S]*group\\s+by']]};
const LANG={Python:'python',JavaScript:'js',SQL:'sql','HTML et CSS':'html'};
const HELP={IndentationError:'Décalez de 4 espaces après « : ».',SyntaxError:'Il manque sans doute une parenthèse, un guillemet ou « : ».',NameError:'Nom mal écrit, ou variable pas encore créée.','document is not':'Ce code agit sur une page web : testez-le dans un fichier HTML.',ReferenceError:'Nom mal écrit, ou variable pas encore créée.',TypeError:'Types mélangés ou valeur absente : affichez la variable.',OSError:'input() ne marche pas ici : écrivez la valeur dans le code.','syntax error':'Relisez juste avant le mot cité après « near ».','no such':'Table ou colonne mal écrite.'};
let W,pret={},file=Promise.resolve(),AIDE,MOD=1;
function exec(lang,code){return file=file.then(()=>new Promise(fin=>{W=W||new Worker('/worker.js');
const t=setTimeout(()=>{W.terminate();W=null;pret={};fin({out:'',err:'Arrêté : trop long. Cherchez une boucle sans fin, ou vérifiez la connexion au premier lancement.'})},pret[lang]?8000:90000);
W.onmessage=m=>{clearTimeout(t);pret[lang]=1;fin(m.data)};W.postMessage({lang,code,setup:SETUP})}))}
function texte(r){if(!r.err)return r.out;const k=Object.keys(HELP).find(k=>r.err.includes(k));return (r.out?r.out+'\n':'')+r.err.trim().split('\n').slice(-3).join('\n')+(k?'\nConseil : '+HELP[k]:'')}
const fait=id=>localStorage['ex:'+S.user.id+':'+id];
async function verif(m,i){const [,,,veut,doit]=EX[m][i],code=$('x'+i).value,o=$('r'+i),n=s=>s.trim().replace(/\.0\b/g,'').replace(/\r/g,'');
o.textContent='Exécution… le premier lancement peut prendre une minute.';const r=await exec(LANG[m],code);
if(r.err)o.textContent=texte(r);
else if(n(r.out)!==veut)o.textContent=`Pas encore.\nVous obtenez :\n${r.out||'(rien)'}\nAttendu :\n${veut}`;
else if(!new RegExp(doit,'i').test(code))o.textContent='Bon résultat, mais obtenez-le comme la consigne le demande.';
else{o.textContent='Réussi !\n'+r.out;localStorage['ex:'+S.user.id+':'+m+i]=code;$('t'+i).textContent='Réussi'}}
async function libre(m){const code=$('libre').value;if(LANG[m]=='html')return $('vue').srcdoc=code;$('sortie').textContent='Exécution…';$('sortie').textContent=texte(await exec(LANG[m],code))}
function essayer(b){$('libre').value=b.previousElementSibling.textContent;$('libre').scrollIntoView({block:'center'})}
function rendu(b,l){if(b.t=='h')return `<h2>${e(b.x)}</h2>`;if(b.t=='p')return `<p>${e(b.x)}</p>`;if(b.t=='li')return `<p>• ${e(b.x)}</p>`;
if(b.t=='c')return `<pre class="k">${e(b.x)}</pre>`+(l?'<button class="o" onclick="essayer(this)">Essayer ce code</button>':'');
return b.rows.map(r=>`<p class="k"><b>${e(r[0])}</b>${r.slice(1).map((c,i)=>`<br>${e(b.head[i+1])} : ${b.head[i+1]=='Exemple'?`<code>${e(c)}</code>`:e(c)}`).join('')}</p>`).join('')}
async function cours(){AIDE=AIDE||await(await fetch('/cours.json')).json();if(view!='cours')return;
const a=AIDE[MOD],m=a.titre.split(' :')[0],l=LANG[m];
app.innerHTML=`<h1>Cours pratiques</h1><label>Choisissez un thème<select onchange="MOD=+this.value;cours()">${AIDE.map((x,i)=>`<option value="${i}"${i==MOD?' selected':''}>${e(x.titre)}</option>`).join('')}</select></label>`
+(EX[m]?card(`<h2>En clair</h2><p>${CLAIR[m]}</p><h2>À vous de jouer</h2>${EX[m].map(([t,c,d],i)=>`<details${i?'':' open'}><summary>${i+1}. ${t} <b id="t${i}">${fait(m+i)?'Réussi':''}</b></summary><p>${c}</p><textarea id="x${i}" aria-label="${t}" rows="6" spellcheck="false">${e(fait(m+i)||d)}</textarea><button onclick="verif('${m}',${i})">Vérifier</button><pre id="r${i}" class="k" role="status"></pre></details>`).join('')}`):'')
+(l?card(`<h2>Essayer librement</h2><textarea id="libre" aria-label="Code libre" rows="8" spellcheck="false"></textarea><button onclick="libre('${m}')">Exécuter</button>${l=='html'?'<iframe id="vue" title="Aperçu" sandbox></iframe>':'<pre id="sortie" class="k"></pre>'}`):'')
+card(`<h2>Le cours</h2><p><button class="o" onclick="lire()">Écouter</button> <button class="o" onclick="pause()">Pause ou reprise</button> <button class="o" onclick="speechSynthesis.cancel()">Arrêter</button></p><div id="cours">${a.blocs.map(b=>rendu(b,l)).join('')}</div>`)}
