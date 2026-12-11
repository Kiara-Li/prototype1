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
        // Living Archive 和这个 deck 在同一个 origin（kiara-li.github.io，本地也是同一个端口），
        // 所以可以直接替它把音乐盒关掉——投影的时候不要有声音。
        try { localStorage.setItem('la-sound', 'off'); } catch (e) { /* 存储被挡住就算了 */ }
        w.innerHTML = `<iframe src="${w.dataset.site}" title="Living Archive"`
                    + ` loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
        // 点进网站里之后键盘事件就落在 iframe 里，翻不了页了。
        // 同源，所以把同一个监听也挂进去，在里面照样能按 ← →。
        const f = w.firstElementChild;
        // 同源的话，把同一个 keydown 挂进 iframe，在网站里也能按 ← →。
        // load 不一定赶得上（缓存过就已经触发了），所以头几秒再试几次。
        const inject = () => {
          try {
            const d = f.contentDocument;
            if (!d || d.__deckKeys) return !!(d && d.__deckKeys);
            d.addEventListener('keydown', onKey);
            d.__deckKeys = true;
            return true;
          } catch (e) { return false; }   // 跨域，走下面两道保险
        };
        f.addEventListener('load', inject);
        [0, 300, 900, 2000, 4000].forEach((ms) => setTimeout(inject, ms));
        // 保险二：鼠标一离开网站就把焦点要回来，这样键盘立刻又归 deck 管
        f.addEventListener('mouseleave', () => window.focus());
      } else if (!here && w.firstElementChild) {
        w.innerHTML = '';
      }
    });
    // 2.c 那个 YouTube：黑布背面铺的是视频自己的那一帧静图，所以等它加载的时候
    // 看到的是画面不是一块黑；开场那几秒 YouTube 会亮频道名，也一起盖住了。
    // 试过提前一屏预加载 + postMessage 倒回第 0 秒，结果播放器会停在暂停状态
    // 把片名弹出来，比黑屏还难看，所以没要。
    $$('.frame[data-yt]').forEach((f) => {
      const here = on && on.contains(f);
      if (here && !f.firstElementChild) {
        const id = f.dataset.yt;
        const q = 'autoplay=1&mute=1&controls=0&loop=1&playlist=' + id
                + '&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1';
        f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?${q}"`
                    + ` allow="autoplay; encrypted-media" allowfullscreen title="Demo video"></iframe>`
                    + '<div class="veil"></div>';
        f.classList.remove('ready');
        clearTimeout(f._veil);
        f._veil = setTimeout(() => f.classList.add('ready'), 2600);
      } else if (!here && f.firstElementChild) {
        clearTimeout(f._veil);
        f.classList.remove('ready');
        f.innerHTML = '';
      }
    });
    // 书的内页、折纸的步骤：一张张自己翻，像视频一样，离开这一屏就停
    $$('.flip').forEach((el) => flip(el, on && on.contains(el)));
    // 本地视频：进来从头静音播，走了就停
    $$('video[data-vid]').forEach((v) => {
      const here = on && on.contains(v);
      if (here) { try { v.currentTime = 0; } catch (e) {} v.play().catch(() => {}); }
      else v.pause();
    });
  }

  // 一帧一帧地翻书。两层图交替淡入，所以翻页不会闪。
  const flips = new Map();
  function flip(el, on) {
    let st = flips.get(el);
    if (!on) { if (st) { clearTimeout(st.t); } return; }
    if (!st) {
      const n = +el.dataset.n, base = el.dataset.src, ms = +el.dataset.ms || 1400;
      const pre = el.dataset.pre || 'f', ext = el.dataset.ext || 'jpg';
      const pad = el.dataset.pad === '0' ? String : (k) => String(k).padStart(2, '0');
      // 书和网站上一样从最后一页往回翻；折纸步骤 data-up 从第一步往后走
      const up = el.dataset.up === '1';
      const src = (i) => `${base}/${pre}${pad(up ? (i % n) + 1 : n - (i % n))}.${ext}`;
      el.innerHTML = '<img alt="Inner pages of the 256 Book"><img alt="">';
      st = { i: 0, n, src, ms, layers: [...el.children], front: 0, t: 0 };
      flips.set(el, st);
      st.layers[0].src = st.src(0);
      st.layers[0].classList.add('on');
      for (let k = 1; k < 4; k++) new Image().src = st.src(k);
    }
    clearTimeout(st.t);
    const tick = () => {
      st.i += 1;
      const next = st.layers[1 - st.front];
      next.src = st.src(st.i);
      next.classList.add('on');
      st.layers[st.front].classList.remove('on');
      st.front = 1 - st.front;
      new Image().src = st.src(st.i + 2);
      st.t = setTimeout(tick, st.ms);
    };
    st.t = setTimeout(tick, st.ms);
  }

  const indexOf = (id) => steps.findIndex((s) => s.id === id);
  const narrow = () => window.matchMedia('(max-width: 760px)').matches;

  function onKey(e) {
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
  }
  document.addEventListener('keydown', onKey);
  // 在嵌进来的网站里点过之后，焦点就落在 iframe 里了。
  // 只要碰一下 deck 自己的地方（网站四周留的那圈黑边）就把焦点要回来。
  ['pointerdown', 'pointermove'].forEach((ev) =>
    document.addEventListener(ev, (e) => {
      if (e.target.tagName !== 'IFRAME') window.focus();
    }, { passive: true }));

  // 滚轮翻页。刚打开那一下浏览器自己会扔一个滚动事件进来，所以先压住 1.2 秒。
  // 门槛调得很高（要连着滚一大段才算一次）：讲的时候手蹭到触控板不能跳页。
  let wheelAt = performance.now() + 400, wheelSum = 0;
  window.addEventListener('wheel', (e) => {
    if (narrow()) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelAt < 1000) return;
    if (Math.abs(e.deltaY) < 4) return;
    if (wheelSum && Math.sign(e.deltaY) !== Math.sign(wheelSum)) wheelSum = 0;
    wheelSum += e.deltaY;
    if (Math.abs(wheelSum) > 320) { go(cur + Math.sign(wheelSum)); wheelAt = now; wheelSum = 0; }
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

  // Archive 那一屏右下角的按钮：键盘万一被嵌进去的网站吃掉，点它一定能走
  $$('.nextbtn').forEach((b) => b.addEventListener('click', () => { window.focus(); go(cur + 1); }));
  $$('.prevbtn').forEach((b) => b.addEventListener('click', () => { window.focus(); go(cur - 1); }));

  const start = indexOf(location.hash.slice(1));
  go(start >= 0 ? start : 0);
  window.addEventListener('hashchange', () => { const i = indexOf(location.hash.slice(1)); if (i >= 0) go(i); });
})();
