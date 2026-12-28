if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  const b=document.createElement('button');
  b.textContent='Installer l’application';
  b.style.cssText='position:fixed;right:12px;bottom:12px;z-index:50';
  b.onclick=()=>{e.prompt();b.remove()};
  document.body.append(b);
});
