class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { egg: false, seat: '', pick: 0, zoom: '', ztf: '' };
    this.T = [[1, 40.71, 52.88, "ЮД", "ЮД", "Юридический департамент"], [2, 50.03, 53.11, "ЮД", "ЮД", "Юридический департамент"], [3, 59.22, 53.11, "КД", "КД", "Коммерческий департамент"], [4, 40.72, 64.11, "Рук.", "РУК", "Руководство: директора"], [5, 49.92, 64.49, "Рук.", "РУК", "Руководство: заместители"], [6, 59.19, 64.37, "РД КД", "РУК КД", "Руководство Коммерческого департамента"], [7, 41.05, 75.82, "HR", "HR", "Департамент по работе с персоналом"], [8, 50.17, 75.7, "РД ДЭБ", "РУК ДЭБ", "Руководство Департамента экономической безопасности"], [9, 59.13, 75.64, "HR", "HR", "Департамент по работе с персоналом"], [10, 40.76, 87.11, "ФД · Авт.", "ФД АВТ", "Финансовый департамент · Авторелиз"], [11, 49.9, 87.04, "ФД", "ФД", "Финансовый департамент"], [12, 59.17, 87.11, "HR · ДРБ", "HR ДРБ", "Департамент по работе с персоналом · Департамент развития бизнеса"], [13, 28.54, 82.3, "КД", "КД", "Коммерческий департамент"], [14, 28.52, 70.8, "ФД", "ФД", "Финансовый департамент"], [15, 28.54, 59.55, "ЮД", "ЮД", "Юридический департамент"], [16, 28.58, 48.27, "КД · РКК", "КД РКК", "Коммерческий департамент · РКК"], [17, 28.55, 36.83, "ДР", "ДР", "Департамент рисков"], [18, 21.43, 76.44, "КД", "КД", "Коммерческий департамент"], [19, 21.42, 65.18, "ДЭБ", "ДЭБ", "Департамент экономической безопасности"], [20, 21.41, 53.69, "КД", "КД", "Коммерческий департамент"], [21, 21.52, 42.54, "КД", "КД", "Коммерческий департамент"], [22, 21.46, 31.16, "СФ", "СФ", "Селект-Финанс"], [23, 14.39, 70.97, "КД", "КД", "Коммерческий департамент"], [24, 14.39, 59.62, "КД", "КД", "Коммерческий департамент"], [25, 14.39, 48.28, "ДРК", "ДРК", "Департамент по работе с клиентами"], [26, 14.39, 36.94, "ДРК", "ДРК", "Департамент по работе с клиентами"], [27, 14.39, 25.61, "СФ · ДРК", "СФ ДРК", "Селект-Финанс · Департамент по работе с клиентами"], [28, 71.32, 82.3, "КД", "КД", "Коммерческий департамент"], [29, 71.32, 70.97, "ДК", "ДК", "Департамент комплаенс"], [30, 71.3, 59.62, "ДИТ", "ДИТ", "Департамент информационных технологий"], [31, 71.3, 48.28, "ДИИ", "ДИИ", "Департамент изъятого имущества"], [32, 71.3, 36.94, "КД", "КД", "Коммерческий департамент"], [33, 78.38, 76.63, "КД", "КД", "Коммерческий департамент"], [34, 78.38, 65.28, "ДИИ · ДК", "ДИИ ДК", "Департамент изъятого имущества · Департамент комплаенс"], [35, 78.38, 53.95, "ДИТ", "ДИТ", "Департамент информационных технологий"], [36, 78.38, 42.61, "ДЭБ", "ДЭБ", "Департамент экономической безопасности"], [37, 78.38, 31.28, "КД", "КД", "Коммерческий департамент"], [38, 85.47, 70.97, "КД", "КД", "Коммерческий департамент"], [39, 85.47, 59.62, "КД", "КД", "Коммерческий департамент"], [40, 85.52, 48.28, "КД", "КД", "Коммерческий департамент"]];
    this.D = [["РУК", "Руководство"], ["КД", "Коммерческий (КД)"], ["ЮД", "Юридический (ЮД)"], ["ФД", "Финансовый (ФД)"], ["HR", "Персонал (HR)"], ["ДЭБ", "Экономическая безопасность (ДЭБ)"], ["ДРК", "Работа с клиентами (ДРК)"], ["ДИТ", "ИТ (ДИТ)"], ["ДИИ", "Изъятое имущество (ДИИ)"], ["ДК", "Комплаенс (ДК)"], ["ДР", "Риски (ДР)"], ["ДРБ", "Развитие бизнеса (ДРБ)"], ["СФ", "Селект-Финанс"], ["АВТ", "Авторелиз"], ["РКК", "РКК"]];
    this.hflakes = [];
    for (let i = 0; i < 42; i++) {
      const sz = 2 + ((i * 7) % 5);
      this.hflakes.push({ l: ((i * 61) % 100) + '%', s: sz + 'px', o: (0.3 + ((i * 13) % 50) / 100).toFixed(2), d: (9 + ((i * 17) % 120) / 10).toFixed(1) + 's', dl: '-' + (((i * 29) % 200) / 10).toFixed(1) + 's' });
    }
    // gold glints over the hero (premiere sparkle), placed mostly around the entrance
    this.glints = [];
    for (let i = 0; i < 16; i++) {
      this.glints.push({ l: (42 + ((i * 37) % 56)) + '%', t: (6 + ((i * 23) % 58)) + '%', s: (14 + ((i * 11) % 18)) + 'px', d: '-' + (((i * 47) % 50) / 10).toFixed(1) + 's', u: (3.2 + ((i * 13) % 30) / 10).toFixed(1) + 's' });
    }
    // sparks for the neon sign and the gold burst from the cinema doors
    this.sparks = [];
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; this.sparks.push({ x: (Math.cos(a) * (1.2 + (i % 3) * .5)).toFixed(2) + 'em', y: (Math.sin(a) * (0.9 + (i % 4) * .35) + .6).toFixed(2) + 'em', d: ((i % 5) * .04).toFixed(2) + 's' }); }
    const gold = ['#E9C979', '#F7E3A1', '#C8963A', '#FFF4C6', '#DCDCDC'];
    this.burst = [];
    for (let i = 0; i < 30; i++) { const a = -Math.PI / 2 + (i / 29 - .5) * 2.6; const r = 3 + (i * 7) % 6;
      this.burst.push({ x: (Math.cos(a) * r).toFixed(1) + 'vw', y: (Math.sin(a) * r * .8 + 2 + (i % 4)).toFixed(1) + 'vw', r: (200 + (i * 53) % 400) + 'deg', bg: gold[i % gold.length], w: (4 + i % 3 * 2) + 'px', h: (7 + i % 4 * 2) + 'px', d: ((i % 6) * .03).toFixed(2) + 's' }); }
    this.eggFlakes = [];
    for (let i = 0; i < 34; i++) {
      const sz = 16 + ((i * 37) % 28);
      this.eggFlakes.push({ l: ((i * 53) % 100) + '%', s: sz + 'px', o: (0.55 + ((i * 17) % 40) / 100).toFixed(2), d: (5 + ((i * 29) % 50) / 10).toFixed(1) + 's', dl: (((i * 43) % 30) / 10).toFixed(1) + 's' });
    }
  }
  componentDidMount() {

    // ===== всегда открывать сайт с первого экрана =====
    // браузер помнит прокрутку и якорь (#guide) после перехода по кнопкам - сбрасываем
    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (err) {}
    try { if (location.hash && document.getElementById(location.hash.slice(1))) history.replaceState(null, '', location.pathname + location.search); } catch (err) {}
    window.scrollTo(0, 0); requestAnimationFrame(() => window.scrollTo(0, 0));
    // переходы по якорям внутри страницы - плавно и без записи #якоря в адрес
    this.onAnchor = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null; if (!a) return;
      const el = document.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
      e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    document.addEventListener('click', this.onAnchor);
    // ===== полноэкранный просмотр схем с приближением =====
    this.zt = { s: 1, x: 0, y: 0 };
    const zEls = () => { const box = document.querySelector('.zbox.is-full'); return box ? { box, view: box.querySelector('.zview'), st: box.querySelector('.zstage') } : null; };
    const zClamp = (e) => {
      const t = this.zt, vw = e.view.clientWidth, vh = e.view.clientHeight, w = e.st.offsetWidth * t.s, h = e.st.offsetHeight * t.s;
      t.x = w <= vw ? (vw - w) / 2 : Math.min(0, Math.max(vw - w, t.x));
      t.y = h <= vh ? (vh - h) / 2 : Math.min(0, Math.max(vh - h, t.y));
    };
    this.zApply = (commit) => {
      const e = zEls(); if (!e) return; zClamp(e);
      const tf = 'transform: translate(' + this.zt.x.toFixed(1) + 'px, ' + this.zt.y.toFixed(1) + 'px) scale(' + this.zt.s.toFixed(3) + ')';
      e.st.setAttribute('style', tf);
      if (commit) this.setState({ ztf: tf });
    };
    this.zFit = () => { this.zt = { s: 1, x: 0, y: 0 }; this.zApply(true); };
    const zoomAt = (ns, px, py) => { const t = this.zt; ns = Math.min(5, Math.max(1, ns)); t.x = px - (px - t.x) * ns / t.s; t.y = py - (py - t.y) * ns / t.s; t.s = ns; };
    const pts = new Map(); let g = null, lastTap = 0;
    const rel = (e, v) => { const r = v.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const gStart = (v) => {
      const a = [...pts.values()], t = this.zt;
      if (a.length >= 2) { const m = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; g = { pinch: true, d0: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, m0: m, s0: t.s, x0: t.x, y0: t.y }; }
      else if (a.length === 1) g = { pinch: false, p0: a[0], x0: t.x, y0: t.y };
    };
    this.zDown = (e) => {
      const z = zEls(); if (!z || !z.view.contains(e.target)) return;
      if (pts.size === 0) this.zMoved = false;
      pts.set(e.pointerId, rel(e, z.view)); gStart(z.view);
      try { z.view.setPointerCapture(e.pointerId); } catch (err) {}
    };
    this.zMove = (e) => {
      const z = zEls(); if (!z || !pts.has(e.pointerId) || !g) return;
      pts.set(e.pointerId, rel(e, z.view)); const a = [...pts.values()], t = this.zt;
      if (g.pinch && a.length >= 2) {
        const d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), m = { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 };
        const ns = Math.min(5, Math.max(1, g.s0 * d / g.d0)), px = (g.m0.x - g.x0) / g.s0, py = (g.m0.y - g.y0) / g.s0;
        t.s = ns; t.x = m.x - px * ns; t.y = m.y - py * ns; this.zMoved = true;
      } else if (!g.pinch) {
        const dx = a[0].x - g.p0.x, dy = a[0].y - g.p0.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) this.zMoved = true;
        t.x = g.x0 + dx; t.y = g.y0 + dy;
      }
      this.zApply(false);
    };
    this.zUp = (e) => {
      const z = zEls(); if (!pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId); pts.delete(e.pointerId);
      if (z && pts.size === 0 && !this.zMoved && e.pointerType !== 'mouse') {
        const now = Date.now();
        if (now - lastTap < 320) { if (this.zt.s > 1.2) this.zt.s = 1, this.zt.x = 0, this.zt.y = 0; else zoomAt(2.6, p.x, p.y); this.zMoved = true; lastTap = 0; }
        else lastTap = now;
      }
      if (z) { gStart(z.view); if (pts.size === 0) { g = null; this.zApply(true); } }
    };
    this.zWheel = (e) => { const z = zEls(); if (!z || !z.view.contains(e.target)) return; e.preventDefault(); const p = rel(e, z.view); zoomAt(this.zt.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p.x, p.y); this.zApply(true); };
    this.zKey = (e) => { if (e.key === 'Escape' && this.state.zoom) this.zCloseNow(); };
    this.zCloseNow = () => { document.documentElement.classList.remove('z-lock'); this.zt = { s: 1, x: 0, y: 0 }; this.setState({ zoom: '', ztf: '' }); };
    window.addEventListener('pointerdown', this.zDown); window.addEventListener('pointermove', this.zMove);
    window.addEventListener('pointerup', this.zUp); window.addEventListener('pointercancel', this.zUp);
    window.addEventListener('wheel', this.zWheel, { passive: false }); window.addEventListener('keydown', this.zKey);
    // the hero scene is laid out like background-size: cover, so the animated layers stay glued to the picture
    this.heroEl = document.querySelector('.scene-box');
    this.measure = () => {
      const el = this.heroEl; if (!el) return;
      const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
      const ar = 2400 / 1400, narrow = window.innerWidth <= 1023;
      // cover: the picture fills the hero; crop mostly from the left / sky so the entrance stays in frame
      let sw, sh; if (w / h > ar) { sw = w; sh = w / ar; } else { sh = h; sw = h * ar; }
      const px = narrow ? 0.774 : 0.75;
      let py = narrow ? 0.5 : 0.3;
      if (!narrow && sh > h) py = Math.min(0.85, Math.max(py, (0.82 * sh - h + 48) / (sh - h)));
      const st = { w: Math.round(sw), h: Math.round(sh), l: Math.round((w - sw) * px), t: Math.round((h - sh) * py) };
      // the car's path is measured from the window: it enters fully past the right edge and leaves fully past the left
      const carW = 0.7346 * st.w, cin = w - st.l + 40, cout = -(st.l + carW) - 40;
      st.car = `--cin: ${Math.round(cin)}px; --cout: ${Math.round(cout)}px; --win: ${Math.round(cin / carW * 953)}deg; --wout: ${Math.round(cout / carW * 953)}deg`;
      if (narrow) st.frame = '';
      else {
        const k = Math.max(0.8, Math.min(1.3, w / 1440, h / 900));
        st.frame = `top: ${Math.round(h * 0.06)}px; transform: scale(${k.toFixed(4)})`;
      }
      const o = this.state.stage;
      if (!o || o.w !== st.w || o.h !== st.h || o.l !== st.l || o.t !== st.t || o.frame !== st.frame || o.car !== st.car) this.setState({ stage: st });
    };
    this.measure();
    // Scroll-triggered surprises. If the whole page already fits in the window (the design canvas,
    // or a very tall screen), nothing ever scrolls into view, so they start when the pointer reaches the block.
    this.unseen = [];
    const whenSeen = (el, threshold, fn) => {
      if (!el) return;
      const fits = window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (fits || !window.IntersectionObserver) {
        const go = () => { el.removeEventListener('pointerenter', go); fn(); };
        el.addEventListener('pointerenter', go);
        this.unseen.push(() => el.removeEventListener('pointerenter', go));
        return;
      }
      const io = new IntersectionObserver((ents) => {
        if (!ents.some((e) => e.isIntersecting)) return;
        io.disconnect(); fn();
      }, { threshold });
      io.observe(el);
      this.unseen.push(() => io.disconnect());
    };
    // the RESO snowflake surprise plays by itself the first time the footer is seen (the button still works)
    whenSeen(document.querySelector('.g-foot'), 0.15, () => this.playEgg(false));
    // paparazzi flashes while scrolling (not more often than every ~2.8 s)
    this.lastFlash = 0;
    this.onScroll = () => {
      const t = Date.now();
      if (t - this.lastFlash < 2800 || Math.random() > 0.5) return;
      this.lastFlash = t;
      const left = Math.random() < 0.5, prev = this.state.flash;
      this.setState({ flash: { cls: prev && prev.cls === 'fa' ? 'fb' : 'fa', x: (left ? 4 + Math.random() * 10 : 86 + Math.random() * 10).toFixed(1) + '%', y: (18 + Math.random() * 64).toFixed(1) + '%' } });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    // warm spotlight that follows the cursor on dark sections (desktop only)
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const root = document.documentElement; let raf = 0, mx = 0, my = 0;
      this.onMove = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(() => { raf = 0; root.style.setProperty('--mx', mx + 'px'); root.style.setProperty('--my', my + 'px'); }); };
      window.addEventListener('mousemove', this.onMove, { passive: true });
    }
    if (window.ResizeObserver && this.heroEl) { this.ro = new ResizeObserver(() => this.measure()); this.ro.observe(this.heroEl); }
    window.addEventListener('resize', this.measure);
  }
  componentWillUnmount() { document.removeEventListener('click', this.onAnchor); ['pointerdown','pointermove','pointerup','pointercancel'].forEach((n, i) => window.removeEventListener(n, [this.zDown, this.zMove, this.zUp, this.zUp][i])); window.removeEventListener('wheel', this.zWheel); window.removeEventListener('keydown', this.zKey); document.documentElement.classList.remove('z-lock'); clearTimeout(this.eggTimer); (this.neonTimers || []).forEach(clearTimeout); clearTimeout(this.doorTimer); (this.unseen || []).forEach((off) => off()); window.removeEventListener('scroll', this.onScroll); if (this.onMove) window.removeEventListener('mousemove', this.onMove); if (this.ro) this.ro.disconnect(); window.removeEventListener('resize', this.measure); }

  // soft "ding" made with Web Audio (no sound file), only after a click
  ding() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      this.ac = this.ac || new AC(); const ac = this.ac, t = ac.currentTime;
      [[1318.5, .09], [1975.5, .05], [2637, .025]].forEach(([f, v]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.2);
      });
    } catch (e) { /* sound is optional */ }
  }
  // snowfall; the greeting is shown only when the snowflake button is clicked
  playEgg(withMsg) {
    clearTimeout(this.eggTimer);
    this.setState({ egg: false, eggMsg: !!withMsg }, () => { this.setState({ egg: true }); this.eggTimer = setTimeout(() => this.setState({ egg: false }), 8000); });
  }
  // ===== РАССАДКА =====
  // this.T: [номер, x в %, y в %, подпись на схеме, ключи департаментов, расшифровка]; стол 41 свободный и не показывается
  seatVals() {
    const s = this.state, key = s.seat, pick = s.pick, T = this.T;
    const hits = key ? T.filter((t) => t[4].split(' ').indexOf(key) >= 0).map((t) => t[0]) : [];
    const tables = T.map((t) => {
      const hit = hits.indexOf(t[0]) >= 0, picked = pick === t[0];
      return { n: t[0], x: t[1], y: t[2], lab: t[3], cls: (hit ? 'hit' : '') + (picked ? ' picked' : ''), on: hit || picked ? 'true' : 'false',
        aria: 'Стол ' + t[0] + ': ' + t[5] };
    });
    const p = T.find((t) => t[0] === pick);
    return {
      tables,
      seat: { has: hits.length > 0, none: !hits.length, cls: key || pick ? 'has-sel' : '', word: hits.length > 1 ? 'ваши столы №' : 'ваш стол №', list: hits.join(', '),
        dept: key ? (this.D.find((d) => d[0] === key) || ['', ''])[1] + ':' : '' },
      pick: { has: !!p, n: p ? p[0] : '', text: p ? p[5] : '' },
      seatDepts: this.D.map((d) => ({ k: d[0], name: d[1], sel: d[0] === key })),
      ssel: Object.assign({ none: !key }, ...this.D.map((d, i) => ({ ['k' + i]: d[0] === key })))
    };
  }
  renderVals() {
    const s = this.state;
    return {
      ...this.seatVals(),
      onSeat: (e) => {
        const k = e.target.value;
        this.setState({ seat: k, pick: 0 });
        // on narrow screens the plan scrolls sideways: bring the first highlighted table into view
        setTimeout(() => {
          const box = document.querySelector('.hall-scroll'), hit = box && box.querySelector('.tbl.hit');
          if (box && hit && box.scrollWidth > box.clientWidth) box.scrollTo({ left: Math.max(0, hit.offsetLeft - box.clientWidth / 2), behavior: 'smooth' });
        }, 60);
      },
      zm: { map: s.zoom === 'map' ? 'is-full' : '', hall: s.zoom === 'hall' ? 'is-full' : '', mapTf: s.zoom === 'map' ? s.ztf : '', hallTf: s.zoom === 'hall' ? s.ztf : '' },
      zOpen: (e) => {
        if (this.state.zoom) return;
        const b = e.target && e.target.closest ? e.target.closest('[data-zopen]') : null; if (!b) return;
        document.documentElement.classList.add('z-lock');
        this.zt = { s: 1, x: 0, y: 0 };
        this.setState({ zoom: b.getAttribute('data-zopen'), ztf: '' });
        requestAnimationFrame(() => requestAnimationFrame(() => this.zFit && this.zFit()));
      },
      zClose: () => this.zCloseNow && this.zCloseNow(),
      pickTable: (e) => {
        if (this.zMoved) { this.zMoved = false; return; }
        const b = e.target && e.target.closest ? e.target.closest('[data-n]') : null; if (!b) return;
        const n = +b.getAttribute('data-n'); this.setState({ pick: this.state.pick === n ? 0 : n });
      },
      egg: s.egg, eggFlakes: this.eggFlakes,
      ready: !!s.stage, hflakes: this.hflakes, glints: this.glints,
      flash: s.flash || { cls: '', x: '0%', y: '0%' },
      sparks: this.sparks, burst: this.burst, doorBurst: !!s.doorBurst, doorCls: s.doorCls || '',
      neon: { cls: s.neon ? 'n-' + s.neon : '', ny: s.neon === 'ny', std: s.neon !== 'ny', sparks: s.neon === 'spark' },
      // easter egg: the neon sparks, goes dark and relights as "С Новым годом!"
      neonClick: () => {
        if (this.state.neon) return;
        (this.neonTimers || []).forEach(clearTimeout);
        this.setState({ neon: 'spark' });
        this.neonTimers = [
          setTimeout(() => this.setState({ neon: 'off' }), 450),
          setTimeout(() => this.setState({ neon: 'ny' }), 1150),
          setTimeout(() => this.setState({ neon: '' }), 5600)
        ];
      },
      // easter egg: the cinema doors open out of turn with a gold burst and a soft ding
      doorClick: () => {
        clearTimeout(this.doorTimer);
        const next = this.state.doorCls === 'pop-a' ? 'pop-b' : 'pop-a';
        this.setState({ doorCls: next, doorBurst: false }, () => this.setState({ doorBurst: true }));
        this.ding();
        this.doorTimer = setTimeout(() => this.setState({ doorCls: '', doorBurst: false }), 3300);
      },
      frameStyle: s.stage ? s.stage.frame : '',
      carStyle: s.stage ? s.stage.car : '',
      stageStyle: s.stage ? `left: ${s.stage.l}px; top: ${s.stage.t}px; width: ${s.stage.w}px; height: ${s.stage.h}px; --sw: ${s.stage.w}px` : 'left: 0px; top: 0px; width: 100%; height: 100%',
      eggOn: () => this.playEgg(true),
      eggMsg: !!s.eggMsg,
    };
  }
}

mountDC(Component, { formDemo: 'live' }, document.getElementById('app'), document.getElementById('tpl'));
