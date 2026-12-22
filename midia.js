// Controls for the clips in the model. The live AR camera is independent.
(() => {
  const sheet = document.getElementById('sheet');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const manage = video => {
    const button = document.createElement('button');
    button.className = 'film-control';
    button.type = 'button';
    video.after(button);
    video.defaultMuted = video.muted = true;
    video.playsInline = true;
    function sync() {
      button.textContent = video.paused ? 'Reproduzir' : 'Pausar';
    }
    function fallback() {
      if (!video.isConnected) return;
      const still = new Image();
      still.alt = video.getAttribute('aria-label') || 'Cena da simulação';
      still.src = video.poster;
      still.className = video.className;
      video.replaceWith(still);
      button.textContent = 'Cena em foto';
      button.disabled = true;
    }
    async function play() {
      try { await video.play(); }
      catch { if (video.error) fallback(); else sync(); }
    }
    video.addEventListener('play',sync);
    video.addEventListener('pause',sync);
    video.addEventListener('error',fallback,{once:true});
    button.onclick = () => video.paused ? play() : video.pause();
    sync();
    if (video.error) fallback();
    else if (!reduce.matches) play();
  };
  const managed = new WeakSet();
  new MutationObserver(() => {
    for (const v of sheet.querySelectorAll('video')) {
      if (!managed.has(v)) { managed.add(v); manage(v); }
    }
  }).observe(sheet,{childList:true,subtree:true});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) sheet.querySelectorAll('video').forEach(v=>v.pause());
  });
})();
