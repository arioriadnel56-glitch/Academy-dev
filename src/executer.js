// Exécute le code dans QuickJS (WebAssembly), sans accès au serveur, avec limites de temps et de mémoire.
const { newQuickJSWASMModule, shouldInterruptAfterDeadline } = require('quickjs-emscripten');
const PRELUDE = `const __o=[];const console={log:(...a)=>__o.push(a.join(' ')),warn(){},error(){},info(){},debug(){},table(){},assert(c,...a){if(!c)__o.push('Assertion échouée : '+a.join(' '))}};
const __p=new WeakSet(),__s=()=>{const p=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='then'?undefined:(Object.prototype.hasOwnProperty.call(t,k)&&k!=='name'&&k!=='length')?t[k]:(t[k]=__s()),apply:(t,x,a)=>{a.forEach(f=>typeof f==='function'&&!__p.has(f)&&f(__s()));return __s()},construct:()=>__s()});__p.add(p);return p};
const __m={},localStorage={getItem:k=>k in __m?__m[k]:null,setItem:(k,v)=>{__m[k]=String(v)},removeItem:k=>{delete __m[k]},clear(){for(const k in __m)delete __m[k]}};
const document=__s(),window=__s(),alert=()=>{},setTimeout=f=>f(),setInterval=()=>0,fetch=()=>__s();
globalThis.addEventListener=__s();globalThis.location=__s();globalThis.navigator=__s();globalThis.history=__s();globalThis.FormData=__s();globalThis.requestAnimationFrame=()=>0;`;
const scripts = c => /<[a-z!]/i.test(c) ? [...c.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join('\n;') : c;
async function sortie(code) {
  const js = await newQuickJSWASMModule(); // un module neuf : un plantage ne touche pas les autres élèves
  return JSON.parse(js.evalCode(`${PRELUDE}\n${scripts(code)}\n;JSON.stringify(__o)`, { shouldInterrupt: shouldInterruptAfterDeadline(Date.now() + 1000), memoryLimitBytes: 16e6 }));
}
const nombres = l => l.filter(x => x.trim() && !isNaN(x)).length;
// Les textes restent libres : on exige que le code tourne et produise au moins autant de résultats.
async function comparerExecution(code, modele) {
  let attendu; try { attendu = await sortie(modele); } catch { return null; }
  let obtenu; try { obtenu = await sortie(code); } catch (e) { return 'Ton code plante à l’exécution : ' + (e.message || 'boucle sans fin'); }
  if (obtenu.length < attendu.length) return `Ton code affiche ${obtenu.length} résultat(s) dans la console, il en faut au moins ${attendu.length}.`;
  return nombres(obtenu) < nombres(attendu) ? 'Il manque des résultats calculés (des nombres) dans la console.' : null;
}
module.exports = { comparerExecution, sortie };
