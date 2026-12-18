export const CLIENT_SCRIPT = `
(() => {
  const root = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const modalRoot = document.getElementById('modal-root');
  const snowCanvas = document.getElementById('snow-canvas');
  const fxCanvas = document.getElementById('fx-canvas');

  const esc = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  /* Two-tone hand-drawn Christmas sketch SVG icons */
  const ICONS = {
    starCoin: '<svg width="34" height="34" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="25" fill="#FFD15C" stroke="#17201C" stroke-width="2.5"/><circle cx="32" cy="32" r="19.5" stroke="#0F5E43" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M32 14l3.5 12.6L48 32l-12.5 3.6L32 49l-3.5-13.4L16 32l12.5-5.4z" fill="#FFFDF6" stroke="#17201C" stroke-width="2.1" stroke-linejoin="round"/></svg>',
    gift: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2.2" fill="#FDECEC" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="7" width="18" height="3.8" rx="1.3" fill="#D6333B" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 7c-1.5-2.6-4.4-3.2-4.6-1.5-.2 1.3 2 1.6 4.6 1.5Zm0 0c1.5-2.6 4.4-3.2 4.6-1.5.2 1.3-2 1.6-4.6 1.5Z" fill="#FFD15C" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    tree: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l4.5 6h-2.2l3.8 5.2h-2.4l3.3 4.8H5l3.3-4.8H5.9L9.7 9H7.5L12 3Z" fill="#0F5E43" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 19v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    crown: '<svg width="24" height="20" viewBox="0 0 28 24" fill="none" aria-hidden="true"><path d="M3 18.5L5.2 7.5l5.4 5.2L14 5.2l3.4 7.5 5.4-5.2L25 18.5H3Z" fill="#FFD15C" stroke="#17201C" stroke-width="2" stroke-linejoin="round"/><circle cx="14" cy="4.2" r="1.7" fill="#D6333B" stroke="#17201C" stroke-width="1.3"/></svg>',
    snowflake: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9.5 5.2L12 7.5l2.5-2.3M9.5 18.8L12 16.5l2.5 2.3M5 10.5l2.2-.8-.6-2.3M19 13.5l-2.2.8.6 2.3M19 10.5l-2.2-.8.6-2.3M5 13.5l2.2.8-.6 2.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bellOn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4.5 2 6 2 6H4.5s2-1.5 2-6Z" fill="#FFD15C" fill-opacity="0.45" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    bellOff: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4.5 2 6 2 6H4.5s2-1.5 2-6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    send: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 4L3.5 11.2l6.2 2.8L18 8.2l-5.8 7.5 3.6 4.6L21 4Z" fill="#FFD15C" fill-opacity="0.4" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/></svg>',
    trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 5h10v5.5a5 5 0 0 1-10 0V5Z" fill="#FFD15C" fill-opacity="0.45" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/><path d="M7 7H4.5a2 2 0 0 0-1.9 2.3c.3 1.7 1.7 2.7 4.4 2.7M17 7h2.5a2 2 0 0 1 1.9 2.3c-.3 1.7-1.7 2.7-4.4 2.7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M12 15.5V19M8 20h8" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9.5" cy="8.5" r="3.4" fill="#0F5E43" fill-opacity="0.16" stroke="currentColor" stroke-width="1.85"/><path d="M3.5 19.5c.6-3.2 2.9-5 6-5s5.4 1.8 6 5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><circle cx="16.8" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M17.5 14.8c1.9.4 3.2 1.8 3.6 4.2" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>',
    sliders: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 17h16" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><circle cx="9" cy="7" r="2.7" fill="#FFD15C" stroke="currentColor" stroke-width="1.8"/><circle cx="15.5" cy="17" r="2.7" fill="#0F5E43" fill-opacity="0.25" stroke="currentColor" stroke-width="1.8"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5" stroke="currentColor" stroke-width="1.85"/><path d="M15.8 15.8L20.5 20.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/></svg>',
    eyeOff: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12s3.5-5.5 9-5.5 9 5.5 9 5.5-3.5 5.5-9 5.5S3 12 3 12Z" stroke="currentColor" stroke-width="1.8"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/></svg>',
    refresh: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 11.5A7.5 7.5 0 0 1 18 7l1.8-2v5.5h-5.3l2.1-1.9A5.5 5.5 0 0 0 6.5 12M19.5 12.5A7.5 7.5 0 0 1 6 17l-1.8 2v-5.5h5.3l-2.1 1.9A5.5 5.5 0 0 0 17.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15.5 8l4 4-4 4M9.5 12h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    upload: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16v2.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V16" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><path d="M12 15V4.5M8 8.5L12 4l4 4.5" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#0F5E43" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 12.4l2.4 2.5 5-5.3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    alert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#FFD15C" fill-opacity="0.35" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v4.5M12 16v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 3l1.7 5.3L18 10l-5.3 1.7L11 17l-1.7-5.3L4 10l5.3-1.7L11 3Z" fill="#FFD15C" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" fill="#D6333B" fill-opacity="0.4" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    cake: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="11" width="16" height="9" rx="2.5" fill="#D6333B" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75"/><path d="M4 15c2.5 1.3 5.5-1.3 8 0s5.5-1.3 8 0M12 7v4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M12 4.2c1.2 1.2 1.4 2.4 0 3.2-1.4-.8-1.2-2 0-3.2Z" fill="#FFD15C" stroke="currentColor" stroke-width="1.5"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5l7 2.8v5.5c0 4.8-3 7.8-7 9.2-4-1.4-7-4.4-7-9.2V6.3l7-2.8Z" fill="#0F5E43" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 12l1.8 1.8 3.6-3.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    present: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  function garlandHtml() {
    return (
      '<div class="garland-wrap" aria-hidden="true">' +
      '<svg class="garland-svg" viewBox="0 0 420 26" preserveAspectRatio="xMidYMin slice" fill="none">' +
      '<path d="M-10 3 Q55 18 120 4 T250 5 T380 4 T430 12" stroke="rgba(255,255,255,0.38)" stroke-width="1.4"/>' +
      '<circle class="bulb-a" cx="38" cy="11" r="3.6" fill="#FFD15C"/>' +
      '<circle class="bulb-b" cx="92" cy="9" r="3.3" fill="#FF6B70"/>' +
      '<circle class="bulb-c" cx="152" cy="10" r="3.5" fill="#7BF0BE"/>' +
      '<circle class="bulb-a" cx="212" cy="10" r="3.6" fill="#FFD15C"/>' +
      '<circle class="bulb-b" cx="272" cy="8" r="3.3" fill="#FF6B70"/>' +
      '<circle class="bulb-c" cx="332" cy="10" r="3.5" fill="#7BF0BE"/>' +
      '<circle class="bulb-a" cx="388" cy="8" r="3.6" fill="#FFD15C"/>' +
      '</svg></div>'
    );
  }

  let last = null;
  let prevBal = null;
  let busy = false;
  let toastTimer = null;
  let audioCtx = null;
  let pending = {};
  let adminTab = window.innerWidth >= 900 ? 'board' : 'give';
  let adminTabPicked = false;
  let memberTab = 'wallet';
  let presentMode = false;
  let selectedRecipientId = '';
  let recipientQuery = '';
  let rankQuery = '';
  let logQuery = '';
  let memberQuery = '';
  let freshLogT = 0;

  let soundOn = true;
  let snowOn = true;
  try {
    soundOn = localStorage.getItem('talentSound') !== 'off';
    snowOn = localStorage.getItem('talentSnow') !== 'off';
  } catch {}

  const PRESET_MSGS = [
    '메리 크리스마스!',
    '출석 감사해요',
    '말씀 암송 최고예요',
    '성탄 섬김 고마워요',
    '함께해서 감사해요'
  ];
  const QUICK_AMOUNTS = [1, 5, 10, 20, 50];

  function avClass(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return 'av-' + (h % 5);
  }

  function note(msg, tone = 'info') {
    clearTimeout(toastTimer);
    if (!msg) {
      toastEl.innerHTML = '';
      return;
    }
    const icon =
      tone === 'celebrate'
        ? ICONS.sparkles
        : tone === 'error'
          ? ICONS.alert
          : tone === 'ok'
            ? ICONS.check
            : ICONS.gift;
    toastEl.innerHTML =
      '<div class="toast-pill is-' + esc(tone) + '">' + icon + '<span>' + esc(msg) + '</span></div>';
    toastTimer = setTimeout(() => {
      toastEl.innerHTML = '';
    }, 4200);
  }

  async function request(payload) {
    const res = await fetch('/api', {
      signal: AbortSignal.timeout?.(15000),
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  }

  function formatTime(ts) {
    const d = new Date(ts);
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startYest = startToday - 86400000;
    const hm = d.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
    if (ts >= startToday) return '오늘 ' + hm;
    if (ts >= startYest) return '어제 ' + hm;
    return d.toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function getRankedUsers(users) {
    let curRank = 0;
    return users.map((u, i) => {
      curRank = i > 0 && u.bal === users[i - 1].bal ? curRank : i + 1;
      return { ...u, rank: curRank };
    });
  }

  /* =========================================================
     CHRISTMAS EFFECTS: AMBIENT SNOWFALL + CELEBRATION + SPARKLES
     ========================================================= */
  let snowRaf = 0;
  let flakes = [];

  function initSnowLoop() {
    cancelAnimationFrame(snowRaf);
    const ctx2d = snowCanvas.getContext('2d');
    if (!ctx2d || !snowOn || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      if (ctx2d) ctx2d.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
      return;
    }

    function sizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      snowCanvas.width = w * dpr;
      snowCanvas.height = h * dpr;
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    }

    let dims = sizeCanvas();
    const count = dims.w < 640 ? 22 : 38;
    flakes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * dims.w,
      y: Math.random() * dims.h,
      r: 1.8 + Math.random() * 2.6,
      vy: 0.45 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      gold: i % 7 === 0
    }));

    function tick(now) {
      if (!snowOn) return;
      if (!document.hidden) {
        if (window.innerWidth !== Math.round(snowCanvas.width / Math.min(window.devicePixelRatio || 1, 2))) {
          dims = sizeCanvas();
        }
        ctx2d.clearRect(0, 0, dims.w, dims.h);
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx + Math.sin(now * 0.001 + f.phase) * 0.28;
          if (f.y > dims.h + 10) {
            f.y = -10;
            f.x = Math.random() * dims.w;
          }
          if (f.x > dims.w + 10) f.x = -10;
          else if (f.x < -10) f.x = dims.w + 10;

          ctx2d.beginPath();
          ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx2d.fillStyle = f.gold ? 'rgba(229, 154, 26, 0.38)' : 'rgba(255, 255, 255, 0.85)';
          ctx2d.fill();
          if (!f.gold) {
            ctx2d.strokeStyle = 'rgba(15, 94, 67, 0.14)';
            ctx2d.lineWidth = 0.7;
            ctx2d.stroke();
          }
        }
      }
      snowRaf = requestAnimationFrame(tick);
    }
    snowRaf = requestAnimationFrame(tick);
  }

  function runFxParticles(parts, duration = 2200) {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const ctx2d = fxCanvas.getContext('2d');
    if (!ctx2d) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCanvas.width = w * dpr;
    fxCanvas.height = h * dpr;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx2d.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g ?? 0.08;
        p.rot += p.vr;
        if (elapsed < duration && p.y < h + 40) alive = true;
        const alpha = elapsed > duration * 0.72 ? Math.max(0, 1 - (elapsed - duration * 0.72) / (duration * 0.28)) : 1;
        ctx2d.save();
        ctx2d.globalAlpha = alpha;
        ctx2d.translate(p.x, p.y);
        ctx2d.rotate(p.rot);
        ctx2d.fillStyle = p.color;
        if (p.star) {
          ctx2d.beginPath();
          for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            ctx2d.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
            ctx2d.lineTo(Math.cos(ang + Math.PI / 4) * (p.size * 0.36), Math.sin(ang + Math.PI / 4) * (p.size * 0.36));
          }
          ctx2d.closePath();
          ctx2d.fill();
        } else {
          ctx2d.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx2d.restore();
      }
      if (alive) requestAnimationFrame(frame);
      else ctx2d.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  function launchCelebration() {
    const w = window.innerWidth;
    const colors = ['#FFD15C', '#D6333B', '#0F5E43', '#FFFFFF', '#E59A1A'];
    const parts = Array.from({ length: 48 }, (_, i) => ({
      x: w * (0.1 + Math.random() * 0.8),
      y: -20 - Math.random() * 80,
      vx: (Math.random() - 0.5) * 3.4,
      vy: 2.5 + Math.random() * 3.6,
      g: 0.075,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.16,
      star: i % 2 === 0,
      color: colors[i % colors.length]
    }));
    runFxParticles(parts, 2300);
  }

  function burstAt(x, y) {
    const colors = ['#FFD15C', '#D6333B', '#0F5E43'];
    const parts = Array.from({ length: 12 }, (_, i) => {
      const ang = (i / 12) * Math.PI * 2;
      const spd = 2.2 + Math.random() * 2.4;
      return {
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        g: 0.12,
        size: 5 + Math.random() * 3,
        rot: Math.random() * Math.PI,
        vr: 0.15,
        star: true,
        color: colors[i % colors.length]
      };
    });
    runFxParticles(parts, 680);
  }

  function playChime() {
    if (!soundOn || !audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const seq = [
        [659.25, 0],
        [659.25, 0.13],
        [659.25, 0.26],
        [783.99, 0.42],
        [1046.5, 0.58]
      ];
      seq.forEach(([freq, offset]) => {
        const t0 = audioCtx.currentTime + offset;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(0.05, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.36);
      });
    } catch {}
  }

  function animateBalance(el, from, to) {
    if (!el) return;
    if (from === null || from === to || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = to.toLocaleString();
      return;
    }
    const dur = 480;
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = to.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  function confirmModal({ title, subtitle, rows, confirmLabel = '확인', cancelLabel = '취소', illus = '/assets/xmas-gift.webp' }) {
    return new Promise((resolve) => {
      const prevFocus = document.activeElement;
      const rowsHtml = rows
        .map((r) => '<div class="modal-row"><span>' + esc(r.label) + '</span><strong>' + esc(r.value) + '</strong></div>')
        .join('');

      modalRoot.innerHTML =
        '<div class="modal-backdrop" data-modal-close="1">' +
        '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
        '<img class="modal-illus" src="' + esc(illus) + '" alt="" width="68" height="68">' +
        '<h3 class="modal-title" id="modal-title">' + esc(title) + '</h3>' +
        (subtitle ? '<p class="modal-sub">' + esc(subtitle) + '</p>' : '') +
        '<div class="modal-summary">' + rowsHtml + '</div>' +
        '<div class="modal-actions">' +
        '<button type="button" class="btn btn-secondary" data-modal-close="1">' + esc(cancelLabel) + '</button>' +
        '<button type="button" class="btn btn-berry" data-modal-confirm="1">' + esc(confirmLabel) + '</button>' +
        '</div></div></div>';

      const confirmBtn = modalRoot.querySelector('[data-modal-confirm]');
      confirmBtn?.focus();

      function cleanup(val) {
        document.removeEventListener('keydown', onKey);
        modalRoot.removeEventListener('click', onClick);
        modalRoot.innerHTML = '';
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        resolve(val);
      }

      function onKey(e) {
        if (e.key === 'Escape') {
          e.preventDefault();
          cleanup(false);
        }
      }

      function onClick(e) {
        if (e.target.closest('[data-modal-confirm]')) cleanup(true);
        else if (e.target.closest('[data-modal-close]') && (e.target.matches('[data-modal-close]') || e.target.closest('button'))) {
          cleanup(false);
        }
      }

      document.addEventListener('keydown', onKey);
      modalRoot.addEventListener('click', onClick);
    });
  }

  function fieldHtml({ name, label, type = 'text', hint = '', extra = '', isPw = false }) {
    return (
      '<div class="field">' +
      '<label class="field-label" for="f-' + esc(name) + '"><span>' + esc(label) + '</span>' +
      (hint ? '<span class="field-hint">' + esc(hint) + '</span>' : '') +
      '</label>' +
      '<div class="input-wrap">' +
      '<input id="f-' + esc(name) + '" class="input' + (isPw ? ' has-toggle' : '') + '" required name="' + esc(name) + '" type="' + esc(type) + '" ' + extra + '>' +
      (isPw
        ? '<button type="button" class="pw-toggle" data-toggle-pw aria-label="비밀번호 보기">' + ICONS.eye + '</button>'
        : '') +
      '</div></div>'
    );
  }

  /* =========================================================
     1. AUTH SCREENS (MOBILE-FIRST FOCUSED)
     ========================================================= */
  function screen(page = 'member') {
    if (page !== 'activate') pending = {};
    root.className = 'app-shell is-auth';

    const hero =
      '<div class="auth-hero">' +
      garlandHtml() +
      '<div class="auth-hero-copy">' +
      '<div class="hero-eyebrow">MERRY CHRISTMAS</div>' +
      '<h1>우리 부서 달란트</h1>' +
      '<p>전도4부 성탄절 달란트 지갑</p>' +
      '</div>' +
      '<div class="illus-badge"><img src="/assets/xmas-coin.webp" alt="" width="66" height="66"></div>' +
      '</div>';

    if (page === 'waiting') {
      root.innerHTML =
        '<div class="auth-card">' +
        hero +
        '<div class="auth-body">' +
        '<div class="auth-head"><h2>지갑을 준비하고 있어요</h2><p>관리자가 부서 등록을 마친 뒤 로그인할 수 있어요.</p></div>' +
        '<button type="button" class="btn btn-pine" data-action="retry-view">' + ICONS.refresh + '<span>다시 확인하기</span></button>' +
        '<div class="auth-alt">' +
        '<button type="button" class="btn btn-ghost" data-screen="setup">' + ICONS.shield + '<span>관리자 최초 설정</span></button>' +
        '</div></div></div>';
      return;
    }

    const first = page === 'setup';
    const admin = page === 'admin';
    const join = page === 'verify';
    const set = page === 'activate';

    const roleSwitch =
      page === 'member' || page === 'admin'
        ? '<div class="role-switch" role="tablist" aria-label="로그인 유형">' +
          '<button type="button" class="role-tab' + (page === 'member' ? ' is-active' : '') + '" data-screen="member">' + ICONS.tree + '<span>부서원</span></button>' +
          '<button type="button" class="role-tab' + (page === 'admin' ? ' is-active' : '') + '" data-screen="admin">' + ICONS.shield + '<span>관리자</span></button>' +
          '</div>'
        : '';

    const stepTrack =
      join || set
        ? '<div class="step-track" aria-label="첫 로그인 진행 단계">' +
          '<span class="step-chip ' + (join ? 'is-active' : 'is-done') + '">' + (join ? '1. 본인 확인' : '✓ 본인 확인') + '</span>' +
          '<span class="step-dots" aria-hidden="true"></span>' +
          '<span class="step-chip ' + (set ? 'is-active' : '') + '">2. 비밀번호 설정</span>' +
          '</div>'
        : '';

    const title = first
      ? '관리자 최초 설정'
      : admin
        ? '관리자 로그인'
        : join
          ? '첫 로그인 · 본인 확인'
          : set
            ? '새 비밀번호 설정'
            : '부서원 로그인';

    const desc = first
      ? '처음 한 번만 설정합니다. Cloudflare의 SETUP_KEY를 입력해 주세요.'
      : admin
        ? '관리자 계정으로 달란트를 선물하고 현황판을 관리하세요.'
        : join
          ? '등록된 실명과 생일 4자리를 입력하세요. (예: 2월 21일 → 0221)'
          : set
            ? '다음 로그인부터 사용할 10자 이상 비밀번호를 정해 주세요.'
            : '등록된 본인 실명을 아이디로 입력해 주세요.';

    const nmField = fieldHtml({
      name: 'name',
      label: '실명 아이디',
      hint: '닉네임 불가',
      extra: 'autocomplete="username" maxlength="30" placeholder="예) 김민수"'
    });

    const birthField = fieldHtml({
      name: 'pin',
      label: '생일 4자리',
      type: 'password',
      isPw: true,
      hint: '월일 4자리',
      extra: 'inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="2월 21일 → 0221" autocomplete="off"'
    });

    const twiceFields =
      fieldHtml({
        name: 'confirm',
        label: '본인 실명 다시 입력',
        extra: 'maxlength="30" placeholder="실명을 한 번 더 입력" autocomplete="off"'
      }) +
      fieldHtml({
        name: 'p',
        label: '새 비밀번호',
        type: 'password',
        isPw: true,
        hint: '10자 이상',
        extra: 'minlength="10" maxlength="128" placeholder="10자 이상 입력" autocomplete="new-password"'
      }) +
      fieldHtml({
        name: 'repeat',
        label: '새 비밀번호 확인',
        type: 'password',
        isPw: true,
        extra: 'maxlength="128" placeholder="비밀번호 다시 입력" autocomplete="new-password"'
      }) +
      '<div class="status-note" id="match" role="status">' +
      ICONS.alert +
      '<span>실명 확인과 10자 이상 비밀번호를 두 번 입력해 주세요.</span></div>';

    let fields = '';
    if (set) {
      fields =
        '<div class="identity-banner">' + ICONS.check + '<span><strong>' + esc(pending.name) + '</strong>님 본인이 맞으신가요?</span></div>' +
        twiceFields;
    } else if (first) {
      fields =
        nmField +
        fieldHtml({
          name: 'code',
          label: '관리자 설정 코드 (SETUP_KEY)',
          type: 'password',
          isPw: true,
          extra: 'placeholder="설정 키 입력" autocomplete="off"'
        }) +
        twiceFields;
    } else if (join) {
      fields = nmField + birthField;
    } else {
      fields =
        nmField +
        '<input type="hidden" name="role" value="' + esc(page) + '">' +
        fieldHtml({
          name: 'p',
          label: '비밀번호',
          type: 'password',
          isPw: true,
          extra: 'placeholder="비밀번호 입력" autocomplete="current-password"'
        });
    }

    const submitLabel = first
      ? '관리자 계정 만들기'
      : join
        ? '다음 · 비밀번호 설정'
        : set
          ? '비밀번호 설정 후 로그인'
          : admin
            ? '관리자 로그인'
            : '내 지갑 열기';

    const submitCls = admin ? 'btn btn-berry' : 'btn btn-pine';

    let altBox = '';
    if (first) {
      altBox = '<div class="auth-alt"><button type="button" class="btn btn-ghost" data-screen="waiting">돌아가기</button></div>';
    } else if (page === 'member') {
      altBox =
        '<div class="auth-alt">' +
        '<button type="button" class="btn btn-gold" data-screen="verify">' + ICONS.cake + '<span>첫 로그인 · 생일 4자리로 시작</span></button>' +
        '</div>';
    } else if (join || set) {
      altBox = '<div class="auth-alt"><button type="button" class="btn btn-ghost" data-screen="member">부서원 로그인으로 돌아가기</button></div>';
    }

    root.innerHTML =
      '<div class="auth-card">' +
      hero +
      '<div class="auth-body">' +
      roleSwitch +
      stepTrack +
      '<div class="auth-head"><h2>' + esc(title) + '</h2><p>' + esc(desc) + '</p></div>' +
      '<form id="' + esc(first || join || set ? page : 'login') + '">' +
      fields +
      '<button class="' + submitCls + '" ' + (set || first ? 'disabled' : '') + '>' + esc(submitLabel) + '</button>' +
      '</form>' +
      altBox +
      '</div></div>';
  }

  /* =========================================================
     SHARED RANKING, FEED & NAV RENDERERS
     ========================================================= */
  function renderTopNav(d, items, curTab, isBoard) {
    const subLabel = d.admin ? '성탄 관리자 콘솔' : '나의 성탄 지갑';
    const fxBtns =
      '<button type="button" class="icon-btn only-icon' + (snowOn ? ' is-active-fx' : ' is-muted') + '" data-action="toggle-snow" title="' + (snowOn ? '눈 내리기 끄기' : '눈 내리기 켜기') + '" aria-label="눈 효과 전환">' + ICONS.snowflake + '</button>' +
      '<button type="button" class="icon-btn only-icon' + (soundOn ? ' is-active-fx' : ' is-muted') + '" data-action="toggle-sound" title="' + (soundOn ? '알림음 끄기' : '알림음 켜기') + '" aria-label="알림음 전환">' + (soundOn ? ICONS.bellOn : ICONS.bellOff) + '</button>' +
      '<button type="button" class="icon-btn only-icon" data-action="refresh" title="새로고침" aria-label="새로고침">' + ICONS.refresh + '</button>' +
      '<button type="button" class="icon-btn only-icon" data-action="logout" title="로그아웃" aria-label="로그아웃">' + ICONS.logout + '</button>';

    const mobileTop =
      '<header class="mobile-topbar anim-in">' +
      '<div class="brand-lockup">' +
      '<div class="brand-coin">' + ICONS.starCoin + '</div>' +
      '<div class="brand-text"><div class="brand-name">' + esc(d.team) + '</div><div class="brand-sub">' + subLabel + '</div></div>' +
      '</div>' +
      '<div class="top-actions">' + fxBtns + '</div>' +
      '</header>';

    const desktopTop =
      '<header class="desktop-topbar anim-in">' +
      '<div class="brand-lockup">' +
      '<div class="brand-coin">' + ICONS.starCoin + '</div>' +
      '<div class="brand-text"><div class="brand-name">' + esc(d.team) + '</div><div class="brand-sub">' + subLabel + '</div></div>' +
      '</div>' +
      '<nav class="desktop-nav-pills" aria-label="메뉴">' +
      items
        .map(
          (it) =>
            '<button type="button" class="dnav-btn' + (curTab === it.id ? ' is-active' : '') + '" data-nav="' + it.id + '">' +
            it.icon + '<span>' + it.label + '</span></button>'
        )
        .join('') +
      '</nav>' +
      '<div class="top-actions">' + fxBtns + '</div>' +
      '</header>';

    const bottomBar =
      '<nav class="bottom-nav" aria-label="하단 메뉴">' +
      items
        .map(
          (it) =>
            '<button type="button" class="bnav-btn' + (curTab === it.id ? ' is-active' : '') + '" data-nav="' + it.id + '">' +
            it.icon + '<span>' + it.short + '</span></button>'
        )
        .join('') +
      '</nav>';

    return { mobileTop, desktopTop, bottomBar };
  }

  function renderPodium(ranked, unit, myName, isAdmin) {
    const top3 = ranked.slice(0, 3);
    if (top3.length < 3 || top3[0].bal <= 0) return '';
    return (
      '<div class="podium" aria-label="상위 3명">' +
      top3
        .map((u, idx) => {
          const isMe = !isAdmin && u.name === myName;
          return (
            '<div class="podium-slot pos-' + (idx + 1) + ' medal-' + u.rank + (isMe ? ' is-me' : '') + '">' +
            (u.rank === 1 ? '<span class="podium-crown">' + ICONS.crown + '</span>' : '') +
            '<div class="podium-medal">' + u.rank + '</div>' +
            '<div class="podium-name">' + esc(u.name) + '</div>' +
            '<div class="podium-bal">' + u.bal.toLocaleString() + ' ' + esc(unit) + '</div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>'
    );
  }

  function renderRankRows(ranked, unit, myName, isAdmin, query = '') {
    const q = query.trim().toLowerCase();
    const list = q ? ranked.filter((u) => u.name.toLowerCase().includes(q)) : ranked;
    const maxBal = ranked[0]?.bal || 0;
    if (!list.length) {
      return '<div class="empty-state">' + ICONS.users + '<span>' + (q ? '일치하는 부서원이 없어요.' : '첫 부서원을 등록해 주세요.') + '</span></div>';
    }
    return list
      .map((u) => {
        const isMe = !isAdmin && u.name === myName;
        const pct = maxBal > 0 ? Math.max(5, Math.round((u.bal / maxBal) * 100)) : 0;
        const topCls = u.rank <= 3 ? ' top-' + u.rank : '';
        return (
          '<div class="rank-row' + (isMe ? ' is-me' : '') + '">' +
          '<span class="rank-pos' + topCls + '">' + u.rank + '</span>' +
          '<div class="avatar ' + avClass(u.name) + '" aria-hidden="true">' + esc(u.name.slice(0, 1)) + '</div>' +
          '<div class="rank-info">' +
          '<div class="rank-name-line">' +
          '<span class="rank-name">' + esc(u.name) + '</span>' +
          (isMe ? '<span class="me-tag">나</span>' : '') +
          '</div>' +
          '<div class="rank-bar-track"><div class="rank-bar-fill" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          '<div class="rank-right">' +
          '<span class="rank-bal">' + u.bal.toLocaleString() + ' ' + esc(unit) + '</span>' +
          (isAdmin && u.id
            ? '<button type="button" class="mini-give-btn" data-pick-member="' + esc(u.id) + '">+ 선물</button>'
            : '') +
          '</div></div>'
        );
      })
      .join('');
  }

  function renderFeedRows(logs, unit, isAdmin, query = '') {
    const q = query.trim().toLowerCase();
    const list = q
      ? logs.filter((x) => x.name.toLowerCase().includes(q) || (x.msg || '').toLowerCase().includes(q))
      : logs;
    if (!list.length) {
      return (
        '<div class="empty-state">' +
        '<img class="empty-illus" src="/assets/xmas-gift.webp" alt="" width="96" height="96">' +
        '<div>' + (q ? '검색된 선물 내역이 없어요.' : '아직 도착한 선물이 없어요.<br>곧 반가운 성탄 달란트가 도착할 거예요!') + '</div>' +
        '</div>'
      );
    }
    return list
      .map((x) => {
        const fresh = freshLogT && x.t === freshLogT;
        const msg = (x.msg || '').trim();
        return (
          '<article class="feed-item' + (fresh ? ' is-fresh' : '') + '">' +
          '<div class="feed-main">' +
          '<div class="feed-icon" aria-hidden="true">' + ICONS.gift + '</div>' +
          '<div class="feed-copy">' +
          '<div class="feed-name">' + esc(isAdmin ? x.name + '님에게 선물' : unit + ' 선물 도착') + '</div>' +
          '<div class="feed-msg' + (msg ? '' : ' is-empty') + '">' + (msg ? esc(msg) : '따뜻한 마음을 담아 선물했어요') + '</div>' +
          '<div class="feed-time">' + esc(formatTime(x.t)) + '</div>' +
          '</div></div>' +
          '<span class="amount-pill">+' + x.n.toLocaleString() + ' ' + esc(unit) + '</span>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderMemberDirectory(users, unit, query = '') {
    const sorted = [...users].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    const q = query.trim().toLowerCase();
    const list = q ? sorted.filter((u) => u.name.toLowerCase().includes(q)) : sorted;
    if (!list.length) {
      return '<div class="empty-state">' + ICONS.users + '<span>' + (q ? '일치하는 부서원이 없어요.' : '등록된 부서원이 없어요.') + '</span></div>';
    }
    return list
      .map(
        (u) =>
          '<div class="rank-row">' +
          '<div class="avatar ' + avClass(u.name) + '" aria-hidden="true">' + esc(u.name.slice(0, 1)) + '</div>' +
          '<div class="rank-info"><div class="rank-name-line"><span class="rank-name">' + esc(u.name) + '</span></div></div>' +
          '<div class="rank-right">' +
          '<span class="rank-bal">' + u.bal.toLocaleString() + ' ' + esc(unit) + '</span>' +
          '<button type="button" class="mini-give-btn" data-pick-member="' + esc(u.id) + '">+ 선물</button>' +
          '</div></div>'
      )
      .join('');
  }

  function renderRecipientChips(users, validSel, query = '') {
    const sortedAlpha = [...users].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    const q = query.trim().toLowerCase();
    const list = q ? sortedAlpha.filter((m) => m.name.toLowerCase().includes(q)) : sortedAlpha.slice(0, 14);
    if (!list.length) {
      return '<span style="font-size:12.5px;color:var(--ink-3)">검색된 부서원이 없어요.</span>';
    }
    return list
      .map(
        (m) =>
          '<button type="button" class="chip' + (m.id === validSel ? ' is-selected' : '') + '" data-chip-member="' + esc(m.id) + '">' +
          esc(m.name) + '<span class="chip-bal">' + m.bal + '</span></button>'
      )
      .join('');
  }

  function updateRecipientPreview() {
    const form = document.getElementById('give');
    const box = document.getElementById('recipient-preview');
    if (!form || !box || !last) return;
    const id = form.elements.id.value;
    selectedRecipientId = id;
    const amt = Number(form.elements.n.value) || 0;
    const u = last.users.find((x) => x.id === id);

    document.querySelectorAll('[data-chip-member]').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.getAttribute('data-chip-member') === id);
    });

    if (!u) {
      box.innerHTML = '<span>받는 친구를 고르면 선물 후 예상 잔액이 나와요.</span>';
      return;
    }
    const nextBal = amt > 0 ? u.bal + amt : u.bal;
    box.innerHTML =
      '<span><strong>' + esc(u.name) + '</strong>님 현재 ' + u.bal.toLocaleString() + ' ' + esc(last.unit) + '</span>' +
      (amt > 0
        ? '<b>선물 후 ' + nextBal.toLocaleString() + ' ' + esc(last.unit) + '</b>'
        : '<span>수량 입력 대기</span>');
  }

  function updateAmountChips() {
    const form = document.getElementById('give');
    if (!form) return;
    const val = Number(form.elements.n.value);
    document.querySelectorAll('[data-amount]').forEach((btn) => {
      btn.classList.toggle('is-selected', Number(btn.getAttribute('data-amount')) === val);
    });
    updateRecipientPreview();
  }

  /* =========================================================
     WIDESCREEN 현황판 RENDERER (ADMIN + MEMBER)
     ========================================================= */
  function renderBoardView(d, ranked, isAdmin) {
    const u = esc(d.unit);
    const totalTalents = d.users.reduce((acc, x) => acc + x.bal, 0);
    const myEntry = !isAdmin ? ranked.find((x) => x.name === d.name) : null;
    const myRankText = myEntry ? myEntry.rank + '위' : '-';

    const banner =
      '<section class="hero-card is-board-banner anim-in d1">' +
      garlandHtml() +
      '<div class="board-hero-flex">' +
      '<div class="board-hero-left">' +
      '<div class="illus-badge"><img src="/assets/xmas-trophy.webp" alt="" width="66" height="66"></div>' +
      '<div>' +
      '<div class="hero-eyebrow">CHRISTMAS TALENT BOARD</div>' +
      '<h1>' + esc(d.team) + ' 현황판</h1>' +
      '</div></div>' +
      '<div class="board-hero-kpis">' +
      '<div class="board-kpi"><span>참여 부서원</span><strong>' + d.users.length + '명</strong></div>' +
      '<div class="board-kpi"><span>누적 ' + u + '</span><strong>' + totalTalents.toLocaleString() + '</strong></div>' +
      (isAdmin
        ? '<div class="board-kpi"><span>지급 기록</span><strong>' + d.logs.length + '건</strong></div>'
        : '<div class="board-kpi"><span>나의 순위</span><strong>' + myRankText + '</strong></div>') +
      '</div></div>' +
      '<div class="board-actions-bar">' +
      '<span class="live-tag"><span class="live-dot" aria-hidden="true"></span><span>15초마다 실시간 업데이트 중</span></span>' +
      (isAdmin
        ? '<button type="button" class="present-btn" data-action="toggle-present">' + ICONS.present + '<span>' + (presentMode ? '기본 화면으로' : '프레젠테이션 모드') + '</span></button>'
        : '') +
      '</div></section>';

    const rankPanel =
      '<section class="panel anim-in d2">' +
      '<div class="panel-head">' +
      '<div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.trophy + '<span>부서 순위</span></h2></div>' +
      '<span class="count-pill">' + d.users.length + '명</span>' +
      '</div>' +
      renderPodium(ranked, d.unit, d.name, isAdmin) +
      (d.users.length >= 6
        ? '<div class="search-box">' + ICONS.search + '<input type="search" class="input" data-search="rank" value="' + esc(rankQuery) + '" placeholder="이름으로 순위 검색…" aria-label="순위 검색"></div>'
        : '') +
      '<div class="rank-list" id="rank-list-body">' +
      renderRankRows(ranked, d.unit, d.name, isAdmin, rankQuery) +
      '</div></section>';

    const feedPanel =
      '<section class="panel anim-in d3">' +
      '<div class="panel-head">' +
      '<div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.gift + '<span>' + (isAdmin ? '실시간 지급 내역' : '내가 받은 성탄 선물') + '</span></h2></div>' +
      '<span class="count-pill">' + d.logs.length + '건</span>' +
      '</div>' +
      (d.logs.length >= 6
        ? '<div class="search-box">' + ICONS.search + '<input type="search" class="input" data-search="log" value="' + esc(logQuery) + '" placeholder="이름 또는 메시지 검색…" aria-label="내역 검색"></div>'
        : '') +
      '<div class="feed-list" id="feed-list-body">' +
      renderFeedRows(d.logs, d.unit, isAdmin, logQuery) +
      '</div></section>';

    return banner + '<div class="board-grid">' + rankPanel + feedPanel + '</div>';
  }

  /* =========================================================
     MEMBER & ADMIN APP VIEWS
     ========================================================= */
  function renderMemberView(d) {
    const u = esc(d.unit);
    const ranked = getRankedUsers(d.users);
    const myIdx = ranked.findIndex((x) => x.name === d.name);
    const myEntry = myIdx >= 0 ? ranked[myIdx] : null;
    const myRankText = myEntry ? myEntry.rank + '위' : '-';

    const navItems = [
      { id: 'wallet', label: '내 지갑', short: '내 지갑', icon: ICONS.tree },
      { id: 'board', label: '현황판', short: '현황판', icon: ICONS.trophy }
    ];

    const isBoard = memberTab === 'board';
    root.className = isBoard ? 'app-shell is-board' : 'app-shell is-narrow';
    const nav = renderTopNav(d, navItems, memberTab, isBoard);

    if (isBoard) {
      root.innerHTML = nav.mobileTop + nav.desktopTop + renderBoardView(d, ranked, false) + nav.bottomBar;
      return;
    }

    let cheerMsg = '첫 성탄 ' + d.unit + ' 선물을 설레며 기다리고 있어요!';
    if (d.bal > 0 && myEntry) {
      if (myEntry.rank === 1) {
        cheerMsg = '메리 크리스마스! 현재 부서 1위로 멋지게 앞서가고 있어요.';
      } else {
        const higher = ranked.slice(0, myIdx).reverse().find((x) => x.bal > d.bal);
        if (higher) {
          cheerMsg = (higher.bal - d.bal).toLocaleString() + ' ' + d.unit + ' 더 모으면 ' + higher.rank + '위와 나란히!';
        }
      }
    }

    const heroCard =
      '<aside class="hero-card is-pine anim-in d1">' +
      garlandHtml() +
      '<div class="hero-main-row">' +
      '<div class="hero-copy">' +
      '<div class="hero-eyebrow">CHRISTMAS TALENT WALLET</div>' +
      '<h1 class="hero-bal"><span id="hero-bal">' + (prevBal ?? d.bal).toLocaleString() + '</span><span class="hero-unit">' + u + '</span></h1>' +
      '<p class="hero-owner"><strong>' + esc(d.name) + '</strong>님의 달란트 지갑</p>' +
      '</div>' +
      '<div class="illus-badge"><img src="/assets/xmas-coin.webp" alt="" width="66" height="66"></div>' +
      '</div>' +
      '<div class="hero-cheer">' + esc(cheerMsg) + '</div>' +
      '<div class="hero-stats-row">' +
      '<div class="hero-stat"><span>내 순위</span><strong>' + myRankText + '</strong></div>' +
      '<div class="hero-stat"><span>받은 선물</span><strong>' + d.logs.length + '건</strong></div>' +
      '<div class="hero-stat"><span>부서원</span><strong>' + d.users.length + '명</strong></div>' +
      '</div></aside>';

    const giftPanel =
      '<section class="panel anim-in d2">' +
      '<div class="panel-head">' +
      '<div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.gift + '<span>내가 받은 선물 쪽지</span></h2></div>' +
      '<span class="count-pill">' + d.logs.length + '건</span>' +
      '</div>' +
      (d.logs.length >= 6
        ? '<div class="search-box">' + ICONS.search + '<input type="search" class="input" data-search="log" value="' + esc(logQuery) + '" placeholder="메시지 검색…" aria-label="쪽지 검색"></div>'
        : '') +
      '<div class="feed-list" id="feed-list-body">' +
      renderFeedRows(d.logs, d.unit, false, logQuery) +
      '</div>' +
      '<div style="margin-top:12px"><button type="button" class="btn btn-secondary" data-nav="board">' + ICONS.trophy + '<span>우리 부서 순위 현황판 보기</span></button></div>' +
      '</section>';

    root.innerHTML = nav.mobileTop + nav.desktopTop + heroCard + giftPanel + nav.bottomBar;
    animateBalance(document.getElementById('hero-bal'), prevBal, d.bal);
    prevBal = d.bal;
  }

  function renderAdminView(d) {
    const u = esc(d.unit);
    const ranked = getRankedUsers(d.users);
    const totalTalents = d.users.reduce((acc, x) => acc + x.bal, 0);

    const navItems = [
      { id: 'give', label: '선물하기', short: '지급', icon: ICONS.send },
      { id: 'board', label: '현황판', short: '현황판', icon: ICONS.trophy },
      { id: 'members', label: '부서원', short: '부서원', icon: ICONS.users },
      { id: 'settings', label: '설정', short: '설정', icon: ICONS.sliders }
    ];

    const isBoard = adminTab === 'board';
    if (!isBoard) presentMode = false;
    root.className = isBoard ? (presentMode ? 'app-shell is-board is-present' : 'app-shell is-board') : 'app-shell is-narrow';
    const nav = renderTopNav(d, navItems, adminTab, isBoard);

    if (isBoard) {
      const exitBar = presentMode
        ? '<div class="present-exit-bar"><button type="button" class="present-pill" data-action="toggle-snow">' + ICONS.snowflake + '<span>' + (snowOn ? '눈 끄기' : '눈 켜기') + '</span></button><button type="button" class="present-pill" data-action="toggle-present">' + ICONS.present + '<span>프레젠테이션 종료 (ESC)</span></button></div>'
        : '';
      root.innerHTML =
        (presentMode ? exitBar : nav.mobileTop + nav.desktopTop) +
        renderBoardView(d, ranked, true) +
        (presentMode ? '' : nav.bottomBar);
      return;
    }

    const adminHero =
      '<aside class="hero-card is-berry anim-in d1">' +
      garlandHtml() +
      '<div class="hero-main-row">' +
      '<div class="hero-copy">' +
      '<div class="hero-eyebrow">ADMIN CONSOLE</div>' +
      '<h1 class="hero-bal" style="font-size:26px"><span>' + esc(d.team) + '</span></h1>' +
      '<p class="hero-owner"><strong>' + esc(d.name) + '</strong>님 · 부서원 ' + d.users.length + '명 · 총 ' + totalTalents.toLocaleString() + ' ' + u + '</p>' +
      '</div>' +
      '<div class="illus-badge"><img src="/assets/xmas-gift.webp" alt="" width="64" height="64"></div>' +
      '</div></aside>';

    let contentHtml = '';

    if (adminTab === 'give') {
      const sortedAlpha = [...d.users].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
      const validSel = sortedAlpha.some((x) => x.id === selectedRecipientId) ? selectedRecipientId : '';
      const opts = sortedAlpha
        .map(
          (x) =>
            '<option value="' + esc(x.id) + '"' + (x.id === validSel ? ' selected' : '') + '>' +
            esc(x.name) + ' (' + x.bal.toLocaleString() + ' ' + u + ')</option>'
        )
        .join('');

      contentHtml =
        '<section class="panel anim-in d2">' +
        '<div class="panel-head">' +
        '<div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.gift + '<span>성탄 ' + u + ' 선물하기</span></h2></div>' +
        '<span class="count-pill">' + d.users.length + '명</span>' +
        '</div>' +
        '<form id="give">' +
        '<div class="field">' +
        '<label class="field-label" for="give-id"><span>받는 사람</span></label>' +
        '<select id="give-id" class="select" required name="id"><option value="">받는 사람을 선택하세요</option>' + opts + '</select>' +
        (d.users.length >= 8
          ? '<div class="search-box" style="margin-top:8px;margin-bottom:4px">' + ICONS.search + '<input type="search" class="input" data-search="recipient" value="' + esc(recipientQuery) + '" placeholder="빠른 선택 이름 찾기…" aria-label="받는 사람 검색"></div>'
          : '') +
        '<div class="chip-row" id="give-member-chips">' + renderRecipientChips(d.users, validSel, recipientQuery) + '</div>' +
        '<div class="recipient-preview" id="recipient-preview"><span>받는 친구를 고르면 선물 후 예상 잔액이 나와요.</span></div>' +
        '</div>' +
        '<div class="field">' +
        '<label class="field-label" for="give-n"><span>선물 수량</span><span class="field-hint">1 ~ 99,999</span></label>' +
        '<div class="amount-stepper">' +
        '<button type="button" class="step-btn" data-step="-1" aria-label="수량 1 줄이기">−</button>' +
        '<input id="give-n" class="input amount-input" inputmode="numeric" type="number" step="1" required min="1" max="99999" name="n" placeholder="0">' +
        '<button type="button" class="step-btn" data-step="1" aria-label="수량 1 늘리기">+</button>' +
        '</div>' +
        '<div class="chip-row">' +
        QUICK_AMOUNTS.map((v) => '<button type="button" class="chip is-gold" data-amount="' + v + '">+' + v + ' ' + u + '</button>').join('') +
        '</div></div>' +
        '<div class="field">' +
        '<label class="field-label" for="give-msg"><span>격려 메시지 (선택)</span><span class="field-hint" id="msg-counter">0 / 120</span></label>' +
        '<input id="give-msg" class="input" name="msg" maxlength="120" placeholder="함께 전할 성탄 인사를 적어 보세요">' +
        '<div class="chip-row">' +
        PRESET_MSGS.map((m) => '<button type="button" class="chip" data-preset-msg="' + esc(m) + '">' + esc(m) + '</button>').join('') +
        '</div></div>' +
        '<button class="btn btn-berry" ' + (d.users.length ? '' : 'disabled') + '>' + ICONS.send + '<span>' + u + ' 선물 보내기</span></button>' +
        '</form></section>' +
        '<section class="panel anim-in d3">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.sparkles + '<span>방금 보낸 선물</span></h2></div><span class="count-pill">' + d.logs.length + '건</span></div>' +
        '<div class="feed-list">' + renderFeedRows(d.logs.slice(0, 3), d.unit, true) + '</div>' +
        '<div style="margin-top:12px"><button type="button" class="btn btn-secondary" data-nav="board">' + ICONS.trophy + '<span>전체 현황판 보기</span></button></div>' +
        '</section>';
    } else if (adminTab === 'members') {
      contentHtml =
        '<section class="panel anim-in d2">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.users + '<span>새 부서원 등록</span></h2></div></div>' +
        '<form id="add">' +
        fieldHtml({ name: 'name', label: '부서원 실명', extra: 'autocomplete="off" maxlength="30" placeholder="예) 김민수"' }) +
        fieldHtml({
          name: 'pin',
          label: '생일 4자리',
          type: 'password',
          isPw: true,
          hint: '월일 4자리',
          extra: 'inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="2월 21일 → 0221" autocomplete="off"'
        }) +
        '<button class="btn btn-pine">' + ICONS.users + '<span>부서원 등록하기</span></button>' +
        '</form></section>' +
        '<section class="panel anim-in d3">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.upload + '<span>명단 일괄 등록</span></h2></div></div>' +
        '<label class="dropzone" id="roster-drop">' +
        '<input type="file" accept=".json" id="roster">' +
        '<div class="dropzone-icon">' + ICONS.upload + '</div>' +
        '<strong>talent-birthday.json 파일 선택</strong>' +
        '<span>이미 설정한 비밀번호는 유지돼요.</span>' +
        '</label></section>' +
        '<section class="panel anim-in d3">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title"><span>등록된 부서원</span></h2></div><span class="count-pill">' + d.users.length + '명</span></div>' +
        '<div class="search-box">' + ICONS.search + '<input type="search" class="input" data-search="member" value="' + esc(memberQuery) + '" placeholder="부서원 이름 검색…" aria-label="부서원 검색"></div>' +
        '<div class="rank-list" id="member-dir-body">' + renderMemberDirectory(d.users, d.unit, memberQuery) + '</div>' +
        '</section>';
    } else {
      contentHtml =
        '<section class="panel anim-in d2">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.sliders + '<span>부서명 · 보상 단위 설정</span></h2></div></div>' +
        '<div class="settings-preview">' +
        '<div><small>CHRISTMAS WALLET</small><strong id="preview-team">' + esc(d.team) + '</strong></div>' +
        '<span class="settings-preview-unit" id="preview-unit">' + u + '</span>' +
        '</div>' +
        '<form id="settings">' +
        fieldHtml({ name: 'name', label: '부서 이름', hint: '최대 25자', extra: 'maxlength="25" value="' + esc(d.team) + '"' }) +
        fieldHtml({ name: 'unit', label: '보상 단위 이름', hint: '최대 10자', extra: 'maxlength="10" value="' + u + '"' }) +
        '<button class="btn btn-pine">' + ICONS.check + '<span>변경사항 저장하기</span></button>' +
        '</form></section>' +
        '<section class="panel anim-in d3">' +
        '<div class="panel-head"><div class="panel-title-wrap"><h2 class="panel-title">' + ICONS.shield + '<span>운영 안내</span></h2></div></div>' +
        '<div class="feed-list">' +
        '<div class="feed-item"><div class="feed-copy"><div class="feed-name">1. 첫 로그인</div><div class="feed-msg">등록된 실명과 생일 4자리(MMDD)로 본인 확인 후 10자 이상 개인 비밀번호를 설정합니다.</div></div></div>' +
        '<div class="feed-item"><div class="feed-copy"><div class="feed-name">2. 데스크톱 현황판 & 모바일 지급</div><div class="feed-msg">데스크톱에서는 15초마다 자동 갱신되는 현황판과 프레젠테이션 모드를, 모바일에서는 간편 선물 지급 화면을 바로 이용할 수 있어요.</div></div></div>' +
        '</div></section>';
    }

    root.innerHTML = nav.mobileTop + nav.desktopTop + adminHero + contentHtml + nav.bottomBar;
    if (adminTab === 'give') {
      updateRecipientPreview();
      updateAmountChips();
    }
  }

  function renderApp(d) {
    if (d.admin) renderAdminView(d);
    else renderMemberView(d);
  }

  async function call(op = 'view', data = {}) {
    if (busy) return;
    busy = true;
    root.setAttribute('aria-busy', 'true');
    try {
      if (typeof data.name === 'string') data.name = data.name.trim();
      if (typeof data.unit === 'string') data.unit = data.unit.trim();
      if (op === 'activate') Object.assign(data, pending);
      if (['activate', 'setup'].includes(op)) {
        if (data.name !== (data.confirm || '').trim()) {
          note('본인 실명이 일치하지 않아요.', 'error');
          return;
        }
        data.confirm = data.name;
        if (data.p !== data.repeat) {
          note('비밀번호가 일치하지 않아요.', 'error');
          return;
        }
      }

      const payload = { op, key: sessionStorage.talentKey, ...data };
      const d = await request(payload);

      if (d.error) {
        if (!last && op === 'view') {
          root.innerHTML =
            '<div class="loading-card">' +
            '<img class="empty-illus" src="/assets/xmas-gift.webp" alt="" width="96" height="96">' +
            '<h1>지갑을 열지 못했어요</h1>' +
            '<p style="margin-bottom:16px">' + esc(d.error) + '</p>' +
            '<button type="button" class="btn btn-pine" data-action="retry-view">다시 시도</button></div>';
        }
        note(d.error, 'error');
        return;
      }

      if (d.verified) {
        pending = { name: data.name, pin: data.pin };
        screen('activate');
        return;
      }

      if (d.setup || d.login || op === 'logout') {
        sessionStorage.removeItem('talentKey');
        last = null;
        prevBal = null;
        pending = {};
        freshLogT = 0;
        presentMode = false;
        adminTabPicked = false;
        adminTab = window.innerWidth >= 900 ? 'board' : 'give';
        memberTab = 'wallet';
        screen(d.setup ? 'waiting' : 'member');
        if (op === 'logout') note('안전하게 로그아웃했어요.', 'ok');
        return;
      }

      if (!last && d.admin && !adminTabPicked) {
        adminTab = window.innerWidth >= 900 ? 'board' : 'give';
      }

      pending = {};
      sessionStorage.talentKey = d.key;
      if (['login', 'setup', 'activate'].includes(op)) note('');

      const head = d.logs[0];
      const hasNewGift = Boolean(last && op === 'view' && !d.admin && head && head.t !== last.logs[0]?.t);
      if (hasNewGift) {
        freshLogT = head.t;
        note('✦ ' + head.n + ' ' + d.unit + ' 도착! ' + (head.msg || ''), 'celebrate');
        playChime();
        launchCelebration();
      } else if (op === 'give' && head) {
        freshLogT = head.t;
        playChime();
        launchCelebration();
      }

      if (last && op === 'view' && JSON.stringify(last) === JSON.stringify(d)) {
        return;
      }

      last = d;
      renderApp(d);

      if (op === 'give') note('성탄 달란트 선물을 보냈어요!', 'ok');
      else if (op === 'add') note('새 부서원을 등록했어요.', 'ok');
      else if (op === 'import') note(d.issued + '명의 명단을 등록했어요.', 'ok');
      else if (op === 'settings') note('부서 설정을 저장했어요.', 'ok');
    } catch {
      if (!last && op === 'view') {
        root.innerHTML =
          '<div class="loading-card">' +
          '<img class="empty-illus" src="/assets/xmas-gift.webp" alt="" width="96" height="96">' +
          '<h1>연결을 확인해 주세요</h1>' +
          '<p style="margin-bottom:16px">서버 응답이 잠시 지연되고 있어요.</p>' +
          '<button type="button" class="btn btn-pine" data-action="retry-view">다시 시도</button></div>';
      }
      note(
        op === 'give' ? '지급 내역을 먼저 확인해 주세요. 중복 지급될 수 있어요.' : '서버 연결을 확인해 주세요.',
        'error'
      );
    } finally {
      busy = false;
      root.removeAttribute('aria-busy');
    }
  }

  /* Delegated Clicks & Micro-Sparkles */
  document.addEventListener('click', (e) => {
    if (window.AudioContext) audioCtx ??= new AudioContext();

    const spBtn = e.target.closest('[data-sparkle-btn]');
    if (spBtn && e.clientX && e.clientY) burstAt(e.clientX, e.clientY);

    const pwBtn = e.target.closest('[data-toggle-pw]');
    if (pwBtn) {
      const inp = pwBtn.parentElement?.querySelector('input');
      if (inp) {
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        pwBtn.innerHTML = show ? ICONS.eyeOff : ICONS.eye;
        pwBtn.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
      }
      return;
    }

    const screenBtn = e.target.closest('[data-screen]');
    if (screenBtn) {
      screen(screenBtn.getAttribute('data-screen'));
      return;
    }

    const navBtn = e.target.closest('[data-nav]');
    if (navBtn && last) {
      const target = navBtn.getAttribute('data-nav');
      if (last.admin) {
        adminTabPicked = true;
        adminTab = target;
      } else {
        memberTab = target;
      }
      renderApp(last);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const pickBtn = e.target.closest('[data-pick-member]');
    if (pickBtn && last?.admin) {
      selectedRecipientId = pickBtn.getAttribute('data-pick-member');
      adminTabPicked = true;
      adminTab = 'give';
      presentMode = false;
      renderApp(last);
      const amtInput = document.getElementById('give-n');
      if (amtInput) {
        amtInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        amtInput.focus();
      }
      return;
    }

    const chipMember = e.target.closest('[data-chip-member]');
    if (chipMember) {
      const sel = document.getElementById('give-id');
      if (sel) {
        sel.value = chipMember.getAttribute('data-chip-member');
        updateRecipientPreview();
      }
      return;
    }

    const stepBtn = e.target.closest('[data-step]');
    if (stepBtn) {
      const form = document.getElementById('give');
      if (form) {
        const delta = Number(stepBtn.getAttribute('data-step'));
        const cur = Number(form.elements.n.value) || 0;
        const next = Math.min(99999, Math.max(1, cur + delta));
        form.elements.n.value = String(next);
        updateAmountChips();
      }
      return;
    }

    const amtBtn = e.target.closest('[data-amount]');
    if (amtBtn) {
      const form = document.getElementById('give');
      if (form) {
        form.elements.n.value = amtBtn.getAttribute('data-amount');
        updateAmountChips();
      }
      return;
    }

    const presetBtn = e.target.closest('[data-preset-msg]');
    if (presetBtn) {
      const form = document.getElementById('give');
      if (form) {
        form.elements.msg.value = presetBtn.getAttribute('data-preset-msg');
        const counter = document.getElementById('msg-counter');
        if (counter) counter.textContent = form.elements.msg.value.length + ' / 120';
      }
      return;
    }

    const actBtn = e.target.closest('[data-action]');
    if (actBtn) {
      const act = actBtn.getAttribute('data-action');
      if (act === 'logout') call('logout');
      else if (act === 'refresh' || act === 'retry-view') call('view');
      else if (act === 'toggle-present' && last?.admin) {
        presentMode = !presentMode;
        renderApp(last);
      } else if (act === 'toggle-snow') {
        snowOn = !snowOn;
        try {
          localStorage.setItem('talentSnow', snowOn ? 'on' : 'off');
        } catch {}
        initSnowLoop();
        note(snowOn ? '성탄절 눈 내리기 효과를 켰어요.' : '눈 내리기 효과를 껐어요.', 'info');
        if (last) renderApp(last);
      } else if (act === 'toggle-sound') {
        soundOn = !soundOn;
        try {
          localStorage.setItem('talentSound', soundOn ? 'on' : 'off');
        } catch {}
        note(soundOn ? '선물 도착 알림음을 켰어요.' : '선물 도착 알림음을 껐어요.', 'info');
        if (last) renderApp(last);
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && presentMode && last?.admin && !modalRoot.innerHTML) {
      presentMode = false;
      renderApp(last);
    }
  });

  /* Live Inputs without losing cursor focus */
  document.addEventListener('input', (e) => {
    const t = e.target;

    if (t.matches('[data-search="recipient"]') && last) {
      recipientQuery = t.value;
      const box = document.getElementById('give-member-chips');
      if (box) box.innerHTML = renderRecipientChips(last.users, selectedRecipientId, recipientQuery);
      return;
    }

    if (t.matches('[data-search="rank"]') && last) {
      rankQuery = t.value;
      const box = document.getElementById('rank-list-body');
      if (box) box.innerHTML = renderRankRows(getRankedUsers(last.users), last.unit, last.name, last.admin, rankQuery);
      return;
    }

    if (t.matches('[data-search="log"]') && last) {
      logQuery = t.value;
      const box = document.getElementById('feed-list-body');
      if (box) box.innerHTML = renderFeedRows(last.logs, last.unit, last.admin, logQuery);
      return;
    }

    if (t.matches('[data-search="member"]') && last) {
      memberQuery = t.value;
      const box = document.getElementById('member-dir-body');
      if (box) box.innerHTML = renderMemberDirectory(last.users, last.unit, memberQuery);
      return;
    }

    const f = t.form;
    if (!f) return;
    const formId = f.getAttribute('id');

    if (formId === 'give') {
      if (t.name === 'n') updateAmountChips();
      else if (t.name === 'id') updateRecipientPreview();
      else if (t.name === 'msg') {
        const counter = document.getElementById('msg-counter');
        if (counter) counter.textContent = t.value.length + ' / 120';
      }
      return;
    }

    if (formId === 'settings') {
      const pTeam = document.getElementById('preview-team');
      const pUnit = document.getElementById('preview-unit');
      if (pTeam) pTeam.textContent = f.elements.name.value.trim() || '우리 부서';
      if (pUnit) pUnit.textContent = f.elements.unit.value.trim() || '달란트';
      return;
    }

    if (['activate', 'setup'].includes(formId)) {
      const expectedName = (formId === 'activate' ? pending.name : f.elements.name.value).trim();
      const confirmVal = f.elements.confirm.value.trim();
      const a = f.elements.p.value;
      const b = f.elements.repeat.value;

      const nameOk = expectedName.length >= 2 && confirmVal === expectedName;
      const lenOk = a.length >= 10 && a.length <= 128;
      const matchOk = lenOk && a === b;
      const ok = nameOk && matchOk;

      const out = f.querySelector('#match');
      if (out) {
        let msg = '';
        let cls = 'status-note';
        if (!confirmVal) {
          msg = '본인 실명을 한 번 더 입력해 주세요.';
        } else if (!nameOk) {
          msg = '본인 실명이 일치하지 않아요.';
          cls += ' is-err';
        } else if (a.length < 10) {
          msg = '새 비밀번호는 10자 이상 입력해 주세요. (' + a.length + '/10)';
        } else if (!b) {
          msg = '비밀번호를 한 번 더 입력해 주세요.';
        } else if (a !== b) {
          msg = '두 비밀번호가 달라요. 다시 확인해 주세요.';
          cls += ' is-err';
        } else {
          msg = '확인 완료! 바로 시작할 수 있어요.';
          cls += ' is-ok';
        }
        out.className = cls;
        out.innerHTML = (ok ? ICONS.check : ICONS.alert) + '<span>' + esc(msg) + '</span>';
      }
      const btn = f.querySelector('button[type="submit"], button:not([type])');
      if (btn) btn.disabled = !ok;
    }
  });

  document.addEventListener('change', async (e) => {
    const t = e.target;
    if (t.id === 'give-id') {
      updateRecipientPreview();
      return;
    }
    if (t.id !== 'roster' || !t.files.length) return;
    try {
      const members = JSON.parse(await t.files[0].text());
      if (!Array.isArray(members) || !members.length) {
        note('등록할 부서원 정보가 비어 있어요.', 'error');
        t.value = '';
        return;
      }
      const sampleNames = members
        .slice(0, 3)
        .map((m) => m?.name)
        .filter(Boolean)
        .join(', ');
      const ok = await confirmModal({
        title: '명단 일괄 등록',
        subtitle: '선택한 JSON 파일로 부서원 생일 인증 정보를 등록합니다.',
        illus: '/assets/xmas-coin.webp',
        rows: [
          { label: '등록 대상', value: members.length + '명' },
          { label: '예시 이름', value: sampleNames || '-' }
        ],
        confirmLabel: '일괄 등록하기'
      });
      if (ok) await call('import', { members });
    } catch {
      note('등록 파일을 확인해 주세요.', 'error');
    } finally {
      t.value = '';
    }
  });

  document.addEventListener('dragover', (e) => {
    const dz = e.target.closest('#roster-drop');
    if (dz) dz.classList.add('is-drag');
  });
  document.addEventListener('dragleave', (e) => {
    const dz = e.target.closest('#roster-drop');
    if (dz) dz.classList.remove('is-drag');
  });
  document.addEventListener('drop', (e) => {
    const dz = e.target.closest('#roster-drop');
    if (dz) dz.classList.remove('is-drag');
  });

  document.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const formId = f.getAttribute('id');
    const v = Object.fromEntries(new FormData(f));

    if (formId === 'give') {
      const n = Number(v.n);
      if (!Number.isInteger(n) || n < 1 || n > 99999) {
        note('지급 수량은 1에서 99,999 사이의 정수로 입력해 주세요.', 'error');
        return;
      }
      const u = last?.users.find((x) => x.id === v.id);
      if (!u) {
        note('받는 사람을 선택해 주세요.', 'error');
        return;
      }
      v.n = n;
      v.msg = (v.msg || '').trim();
      const ok = await confirmModal({
        title: (last?.unit || '달란트') + ' 선물 보내기',
        subtitle: '확인 버튼을 누르면 마음을 담아 즉시 선물합니다.',
        illus: '/assets/xmas-gift.webp',
        rows: [
          { label: '받는 사람', value: u.name },
          { label: '선물 수량', value: '+' + n.toLocaleString() + ' ' + last.unit },
          { label: '예상 잔액', value: u.bal.toLocaleString() + ' → ' + (u.bal + n).toLocaleString() + ' ' + last.unit },
          { label: '격려 쪽지', value: v.msg || '(메시지 없음)' }
        ],
        confirmLabel: '지금 선물하기'
      });
      if (!ok) return;
      selectedRecipientId = '';
      recipientQuery = '';
    }

    await call(formId, v);
  });

  initSnowLoop();
  call();
  setInterval(() => {
    if (last && (!last.admin || adminTab === 'board') && !document.hidden && !busy) call();
  }, 15000);
})();
`;
