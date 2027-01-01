/* Information sur le stockage : la plateforme n'utilise que le nécessaire, rien à accepter ou refuser. */
(() => {
  try { if (localStorage.getItem('info-cookies')) return; } catch { return; }
  const d = document.createElement('div');
  d.setAttribute('role', 'region');
  d.setAttribute('aria-label', 'Information sur les cookies');
  d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:640px;margin:auto;z-index:999;background:#0b110d;color:#eef6f0;border:1px solid #20e84a66;border-radius:14px;padding:14px 16px;font:14px/1.5 system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 12px 30px #0008';
  d.innerHTML = '<span style="flex:1;min-width:220px">Nous utilisons uniquement le stockage nécessaire au fonctionnement du site. Aucun traceur publicitaire. <a href="cookies.html" style="color:#20e84a">Politique de cookies</a> · <a href="confidentialite.html" style="color:#20e84a">Confidentialité</a></span><button type="button" style="background:#20e84a;color:#031006;border:0;border-radius:10px;padding:9px 18px;font-weight:700;cursor:pointer">J’ai compris</button>';
  d.querySelector('button').onclick = () => { try { localStorage.setItem('info-cookies', '1'); } catch { /* navigation privée */ } d.remove(); };
  document.body.append(d);
})();
