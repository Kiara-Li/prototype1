// Thesis 1 期末演示：一屏一屏往下讲
//   ← → / 空格 / 滚轮 / 左右滑 翻页 · Home End 首尾 · F 全屏 · N 讲稿
//   地址后面的 #id 直接打开那一屏

(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const steps = $$('.step');
  const notesEl = $('#notes');
  let cur = -1;

  function go(i) {
    i = Math.max(0, Math.min(steps.length - 1, i));
    if (i === cur) return;
    cur = i;
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('before', k < i); });
    notesEl.textContent = steps[i].dataset.notes || '';
    history.replaceState(null, '', `#${steps[i].id}`);
    media(steps[i]);
  }

  // 视频和嵌进来的网站都只在当前这一屏里存在：
  // 进来才加载（视频静音自动播，Theme Race 从头跑），离开就拿掉
  function media(on) {
    $$('.web-body[data-site]').forEach((w) => {
      const here = on && on.contains(w);
      if (here && !w.firstElementChild) {
        w.innerHTML = `<iframe src="${w.dataset.site}" title="Living Archive"`
                    + ` loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
      } else if (!here && w.firstElementChild) {
        w.innerHTML = '';
      }
    });
    $$('.frame[data-yt]').forEach((f) => {
      const here = on && on.contains(f);
      if (here && !f.firstElementChild) {
        const id = f.dataset.yt;
        const q = 'autoplay=1&mute=1&controls=0&loop=1&playlist=' + id
                + '&playsinline=1&rel=0&modestbranding=1';
        f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?${q}"`
                    + ` allow="autoplay; encrypted-media" allowfullscreen title="Demo video"></iframe>`;
      } else if (!here && f.firstElementChild) {
        f.innerHTML = '';
      }
    });
  }
  const indexOf = (id) => steps.findIndex((s) => s.id === id);
  const narrow = () => window.matchMedia('(max-width: 760px)').matches;

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(steps.length - 1);
    else if (e.key === 'n' || e.key === 'N') document.body.classList.toggle('notes');
    else if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    }
  });

  // 滚轮翻页。刚打开那一下浏览器自己会扔一个滚动事件进来，所以先压住 1.2 秒，
  // 不然一进页面就自动跳到下一屏；手指蹭一下的小抖动也不算数。
  let wheelAt = performance.now() + 400, wheelSum = 0;
  window.addEventListener('wheel', (e) => {
    if (narrow()) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelAt < 800) return;
    if (Math.abs(e.deltaY) < 4) return;
    if (wheelSum && Math.sign(e.deltaY) !== Math.sign(wheelSum)) wheelSum = 0;
    wheelSum += e.deltaY;
    if (Math.abs(wheelSum) > 90) { go(cur + Math.sign(wheelSum)); wheelAt = now; wheelSum = 0; }
  }, { passive: false });

  let touch = null;
  window.addEventListener('touchstart', (e) => { touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (!touch || narrow()) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
    touch = null;
  });

  // 不让一个词单独落到最后一行（标题不动，标题要能自己换行）
  $$('.body').forEach((e) => {
    if (e.children.length) return;
    e.textContent = e.textContent.replace(/\s+(\S+)\s*$/, ' $1');
  });

  const start = indexOf(location.hash.slice(1));
  go(start >= 0 ? start : 0);
  window.addEventListener('hashchange', () => { const i = indexOf(location.hash.slice(1)); if (i >= 0) go(i); });
})();
