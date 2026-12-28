if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  const b=document.createElement('button');
  b.textContent='Installer l’application';
  b.className='installer';
  b.onclick=()=>{e.prompt();b.remove()};
  document.body.append(b);
});
