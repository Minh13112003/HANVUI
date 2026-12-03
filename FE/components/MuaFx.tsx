'use client';
// Hiệu ứng theo mùa + linh vật ở Trang chủ. Chỉ hoạt động khi chủ đề là Đông, Thu hoặc Tết.
//  - Rơi liên tục: tuyết, lá phong, hoa mai/đào.
//  - Cứ 5–10 giây: pháo hoa (Tết), gió cuốn lá (Thu), sao băng (Đông).
// Tiết kiệm máy: dừng khi chuyển tab / rời cửa sổ / 60 giây không chạm; máy yếu thì ít hạt và 20 khung hình/giây;
// tắt bằng công tắc ở Tài khoản hoặc khi máy bật "Giảm chuyển động" (chưa chọn gì).
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MUA_SYMBOLS } from '@/lib/mua-symbols';
import { getBtn, getFx, getSeason, MUA_EVENT, setBtn, setSeason, type Season } from '@/lib/mua';

const LA_PHONG =
  'M12 2 L13.5 6.5 L17 5 L16 9 L21 9 L18 12 L20 15 L15 14.5 L14 19 L12.6 16 L12.6 22 L11.4 22 L11.4 16 L10 19 L9 14.5 L4 15 L6 12 L3 9 L8 9 L7 5 L10.5 6.5 Z';
const LA_THUONG = 'M12 2 C18 7 18 16 12 22 C6 16 6 7 12 2 Z';
const HOA5 = Array.from({ length: 5 }, (_, i) => {
  const g = (i * 72 * Math.PI) / 180;
  return `M${(12 + 6.2 * Math.sin(g) + 5).toFixed(2)} ${(12 - 6.2 * Math.cos(g)).toFixed(2)} a5 5 0 1 0 -10 0 a5 5 0 1 0 10 0Z`;
}).join(' ');
const MAU_LA = ['#c98a52', '#b5653a', '#d4a15e', '#9c5a33', '#b38a55', '#c47547'];
const MAU_MAI = ['#ffd23f', '#ffc72c', '#ffe08a'];
const MAU_DAO = ['#f7a8b8', '#f48fa6', '#ffc1cc'];

const MASCOT: Record<Exclude<Season, 'default'>, { sym: string; say: string }> = {
  winter: { sym: 'penguin', say: 'Trời lạnh, học vài chữ cho ấm nha! 加油' },
  autumn: { sym: 'squirrel', say: 'Thu về, học đều như lá rơi nha! 加油' },
  tet: { sym: 'de', say: 'Chúc mừng năm mới! 新年快乐' },
};

type Hat = { x: number; y: number; r: number; vy: number; vx: number; pha: number; lac: number; a: number; goc: number; xoay: number; mau: string; ph: boolean };

function chayHieuUng(cv: HTMLCanvasElement, se: Exclude<Season, 'default'>, dark: boolean): () => void {
  const ctx = cv.getContext('2d');
  if (!ctx) return () => {};
  const w = (cv.width = window.innerWidth);
  const h = (cv.height = window.innerHeight);
  const rnd = Math.random;
  const mayYeu = (navigator.hardwareConcurrency || 8) <= 4 || ((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8) <= 4;
  const khoang = mayYeu ? 50 : 33;
  const phong = new Path2D(LA_PHONG);
  const thuong = new Path2D(LA_THUONG);
  const hoa5 = new Path2D(HOA5);

  const n0 = se === 'winter' ? 44 : se === 'autumn' ? 18 : 16;
  const n = Math.round(n0 * (mayYeu ? 0.6 : 1) * Math.min(1, w / 420 + 0.4));
  const mk = (dau: boolean): Hat => {
    if (se === 'tet') {
      const mai = rnd() < 0.55;
      const b = mai ? MAU_MAI : MAU_DAO;
      return { x: rnd() * w, y: dau ? rnd() * h : -20, r: 6 + rnd() * 5, vy: 0.55 + rnd() * 0.7, vx: 0, pha: rnd() * 6.28, lac: 0.5 + rnd() * 0.9, a: 0.75 + rnd() * 0.2, goc: rnd() * 6.28, xoay: (rnd() - 0.5) * 0.05, mau: b[(rnd() * b.length) | 0], ph: mai };
    }
    if (se === 'autumn') {
      return { x: rnd() * w - (dau ? 0 : w * 0.3), y: dau ? rnd() * h : -20, r: 7 + rnd() * 6, vy: 0.6 + rnd() * 0.7, vx: 0.25 + rnd() * 0.45, pha: rnd() * 6.28, lac: 0.6 + rnd() * 0.8, a: 0.55 + rnd() * 0.25, goc: rnd() * 6.28, xoay: (rnd() - 0.5) * 0.06, mau: MAU_LA[(rnd() * 6) | 0], ph: rnd() < 0.6 };
    }
    return { x: rnd() * w, y: dau ? rnd() * h : -10, r: 0.8 + rnd() * 2.4, vy: 0.35 + rnd() * 0.8, vx: 0, pha: rnd() * 6.28, lac: 0.3 + rnd() * 0.8, a: 0.5 + rnd() * 0.45, goc: 0, xoay: 0, mau: '', ph: false };
  };
  const hat: Hat[] = Array.from({ length: n }, () => mk(true));

  /* --- hiệu ứng định kỳ --- */
  type Tia = { x: number; y: number; vx: number; vy: number; s: number; t: number; m: string; r: number };
  type Qua = { x: number; y: number; d: number; vy: number; m: string };
  type Dan = { x: number; y0: number; vx: number; tre: number; t: number; amp: number; tan: number; pha: number; r: number; goc: number; xoay: number; m: string; p: Path2D };
  type Sao = { x: number; y: number; vx: number; vy: number; du: { x: number; y: number }[] };
  type Lap = { x: number; y: number; s: number; t: number; r: number };
  let tia: Tia[] = [];
  let qua: Qua[] = [];
  let dan: Dan[] = [];
  let sao: Sao[] = [];
  let lap: Lap[] = [];
  const bangPhao = dark ? ['#ffd23f', '#ff5a6e', '#ffffff', '#ff9aa6', '#ffb347', '#ffe08a'] : ['#e0102e', '#ff7a00', '#f2a900', '#d81b60', '#c8102e'];
  const bangLa = dark ? ['#ffb35c', '#ff8a3d', '#ffd27a', '#e8743a', '#f2a65a'] : ['#c2561f', '#d98324', '#a63d1a', '#d9a21f', '#8a4b24'];
  const no = (x: number, y: number) => {
    const cuc = rnd() < 0.5;
    const m1 = bangPhao[(rnd() * bangPhao.length) | 0];
    const m2 = bangPhao[(rnd() * bangPhao.length) | 0];
    const so = Math.round((40 + ((rnd() * 16) | 0)) * (mayYeu ? 0.6 : 1));
    for (let i = 0; i < so; i++) {
      const g = (i / so) * 6.283 + rnd() * 0.1;
      const v2 = cuc && i % 2 === 1;
      const t = (v2 ? 1.4 : 2.7) + rnd() * 0.45;
      tia.push({ x, y, vx: Math.cos(g) * t, vy: Math.sin(g) * t, s: 0, t: 38 + rnd() * 16, m: v2 ? m2 : m1, r: 1.5 + rnd() });
    }
  };
  const timers: ReturnType<typeof setTimeout>[] = [];
  const kich = () => {
    if (se === 'tet') {
      const f = () => qua.push({ x: w * (0.15 + rnd() * 0.7), y: h + 6, d: h * (0.1 + rnd() * 0.35), vy: -(h / 70), m: bangPhao[(rnd() * bangPhao.length) | 0] });
      f();
      if (rnd() < 0.3) timers.push(setTimeout(f, 450));
    } else if (se === 'autumn') {
      const hg = rnd() < 0.5 ? 1 : -1;
      const y0 = h * (0.15 + rnd() * 0.5);
      const k = Math.round((10 + ((rnd() * 5) | 0)) * (mayYeu ? 0.7 : 1));
      for (let i = 0; i < k; i++)
        dan.push({ x: hg > 0 ? -30 : w + 30, y0: y0 + (rnd() - 0.5) * 110, vx: hg * (5 + rnd() * 3), tre: (rnd() * 30) | 0, t: 0, amp: 16 + rnd() * 28, tan: 0.04 + rnd() * 0.04, pha: rnd() * 6.28, r: 7 + rnd() * 4, goc: rnd() * 6.28, xoay: (rnd() - 0.5) * 0.22, m: bangLa[(rnd() * 5) | 0], p: rnd() < 0.55 ? phong : thuong });
    } else {
      const f = () => {
        const hg = rnd() < 0.5 ? 1 : -1;
        sao.push({ x: hg > 0 ? w * (0.05 + rnd() * 0.4) : w * (0.55 + rnd() * 0.4), y: h * (0.04 + rnd() * 0.2), vx: hg * (10 + rnd() * 3), vy: 5 + rnd() * 2, du: [] });
      };
      f();
      if (rnd() < 0.3) timers.push(setTimeout(f, 600));
    }
  };

  const veRoi = () => {
    ctx.clearRect(0, 0, w, h);
    for (const b of hat) {
      b.y += b.vy;
      b.pha += se === 'autumn' ? 0.03 : se === 'tet' ? 0.02 : 0.012;
      b.x += b.vx + Math.sin(b.pha) * b.lac * 0.4;
      if (b.y > h + 20 || b.x > w + 30) Object.assign(b, mk(false));
      if (se === 'winter') {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, 6.283);
        ctx.fillStyle = `rgba(255,255,255,${b.a})`;
        ctx.fill();
        if (!dark) {
          ctx.strokeStyle = `rgba(90,150,215,${b.a * 0.35})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
        continue;
      }
      b.goc += b.xoay;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.goc);
      if (se === 'tet') {
        ctx.scale((b.r / 12) * (0.7 + 0.3 * Math.abs(Math.cos(b.pha))), b.r / 12);
        ctx.translate(-12, -12);
        ctx.globalAlpha = b.a;
        ctx.fillStyle = b.mau;
        ctx.fill(hoa5);
        ctx.fillStyle = b.ph ? '#e8731a' : '#c2185b';
        ctx.beginPath();
        ctx.arc(12, 12, 2.6, 0, 6.283);
        ctx.fill();
      } else {
        ctx.scale((b.r / 12) * Math.max(0.25, Math.abs(Math.cos(b.pha))), b.r / 12);
        ctx.translate(-12, -12);
        ctx.globalAlpha = b.a;
        ctx.fillStyle = b.mau;
        ctx.fill(b.ph ? phong : thuong);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };

  const veDK = () => {
    ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';
    for (const q of qua) {
      q.y += q.vy;
      q.vy *= 0.985;
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = q.m;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(q.x, q.y);
      ctx.lineTo(q.x, q.y + 14);
      ctx.stroke();
      if (q.y <= q.d || Math.abs(q.vy) < 1.2) {
        no(q.x, q.y);
        q.y = -9999;
      }
    }
    qua = qua.filter((q) => q.y > -9000);
    for (const p of tia) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.965;
      p.vy = p.vy * 0.965 + 0.045;
      p.s++;
      const k = 1 - p.s / p.t;
      if (k <= 0) continue;
      ctx.globalAlpha = Math.min(1, k * 1.4);
      ctx.fillStyle = p.m;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.5 + k * 0.6), 0, 6.283);
      ctx.fill();
    }
    tia = tia.filter((p) => p.s < p.t);
    for (const l of dan) {
      if (l.tre > 0) {
        l.tre--;
        continue;
      }
      l.t++;
      l.x += l.vx;
      l.goc += l.xoay;
      const y = l.y0 + Math.sin(l.t * l.tan + l.pha) * l.amp + l.t * 0.35;
      ctx.save();
      ctx.translate(l.x, y);
      ctx.rotate(l.goc);
      ctx.scale((l.r / 12) * Math.max(0.3, Math.abs(Math.cos(l.t * 0.13 + l.pha))), l.r / 12);
      ctx.translate(-12, -12);
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = l.m;
      ctx.fill(l.p);
      ctx.restore();
    }
    dan = dan.filter((l) => l.x > -60 && l.x < w + 60);
    const mau = dark ? '255,255,255' : '58,127,196';
    for (const s of sao) {
      s.x += s.vx;
      s.y += s.vy;
      s.du.push({ x: s.x, y: s.y });
      if (s.du.length > 16) s.du.shift();
      if (rnd() < 0.55) lap.push({ x: s.x + (rnd() - 0.5) * 8, y: s.y + (rnd() - 0.5) * 8, s: 0, t: 22 + rnd() * 14, r: 1.8 + rnd() * 2.2 });
      for (let i = 1; i < s.du.length; i++) {
        ctx.globalAlpha = (i / s.du.length) * 0.85;
        ctx.strokeStyle = `rgb(${mau})`;
        ctx.lineWidth = 0.6 + (i / s.du.length) * 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.du[i - 1].x, s.du[i - 1].y);
        ctx.lineTo(s.du[i].x, s.du[i].y);
        ctx.stroke();
      }
    }
    sao = sao.filter((s) => s.x > -40 && s.x < w + 40 && s.y < h + 40);
    for (const p of lap) {
      p.s++;
      const k = 1 - p.s / p.t;
      if (k <= 0) continue;
      const c = p.r * (0.4 + k);
      ctx.globalAlpha = Math.min(1, k * 1.3);
      ctx.strokeStyle = `rgb(${mau})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(p.x - c * 2, p.y);
      ctx.lineTo(p.x + c * 2, p.y);
      ctx.moveTo(p.x, p.y - c * 2);
      ctx.lineTo(p.x, p.y + c * 2);
      ctx.stroke();
    }
    lap = lap.filter((p) => p.s < p.t);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  };

  /* --- vòng lặp, có dừng khi không ai nhìn --- */
  let raf = 0;
  let tr = 0;
  let chay = false;
  let tLich: ReturnType<typeof setTimeout> | undefined;
  let tRanh: ReturnType<typeof setTimeout> | undefined;
  let tDau: ReturnType<typeof setTimeout> | undefined;
  const vong = (t: number) => {
    if (t - tr >= khoang) {
      tr = t;
      veRoi();
      veDK();
    }
    raf = requestAnimationFrame(vong);
  };
  const lenLich = () => {
    tLich = setTimeout(() => {
      kich();
      lenLich();
    }, 5000 + rnd() * 5000);
  };
  const bat = () => {
    if (chay) return;
    chay = true;
    raf = requestAnimationFrame(vong);
    tDau = setTimeout(kich, 1500);
    lenLich();
  };
  const tat = () => {
    if (!chay) return;
    chay = false;
    cancelAnimationFrame(raf);
    clearTimeout(tLich);
    clearTimeout(tDau);
    timers.forEach(clearTimeout);
    timers.length = 0;
    tia = [];
    qua = [];
    dan = [];
    sao = [];
    lap = [];
    ctx.clearRect(0, 0, w, h);
  };
  const conNhin = () => !document.hidden && document.hasFocus();
  const hoatDong = () => {
    clearTimeout(tRanh);
    tRanh = setTimeout(tat, 60000);
    if (conNhin()) bat();
  };
  const sk = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll', 'mousemove'];
  sk.forEach((e) => window.addEventListener(e, hoatDong, { passive: true }));
  const khiDoi = () => (conNhin() ? hoatDong() : tat());
  window.addEventListener('focus', khiDoi);
  window.addEventListener('blur', tat);
  document.addEventListener('visibilitychange', khiDoi);
  hoatDong();

  return () => {
    tat();
    clearTimeout(tRanh);
    sk.forEach((e) => window.removeEventListener(e, hoatDong));
    window.removeEventListener('focus', khiDoi);
    window.removeEventListener('blur', tat);
    document.removeEventListener('visibilitychange', khiDoi);
  };
}

export default function MuaFx() {
  const path = usePathname();
  const [season, setSeasonState] = useState<Season>('default');
  const [fx, setFxState] = useState(false);
  const [dark, setDark] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);

  // Đọc lại lựa chọn đã lưu (đoạn chống nháy ở layout đã đặt thuộc tính trên <html>) và theo dõi khi đổi.
  useEffect(() => {
    const sync = () => {
      setSeasonState(getSeason());
      setFxState(getFx());
      const t = document.documentElement.getAttribute('data-theme');
      setDark(t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches));
    };
    sync();
    // Bảo đảm thuộc tính khớp với giá trị đã lưu (trường hợp script chống nháy không chạy).
    setSeason(getSeason());
    setBtn(getBtn());
    window.addEventListener(MUA_EVENT, sync);
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', sync);
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      window.removeEventListener(MUA_EVENT, sync);
      mq.removeEventListener('change', sync);
      mo.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = cv.current;
    if (!el || season === 'default' || !fx) return;
    return chayHieuUng(el, season, dark);
  }, [season, fx, dark]);

  if (season === 'default') return null;
  const m = MASCOT[season];
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MUA_SYMBOLS }} />
      {fx ? <canvas ref={cv} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 30, pointerEvents: 'none' }} /> : null}
      {path === '/' ? (
        <div className="mua-mas" aria-hidden="true">
          <svg viewBox="0 0 80 92">
            <use href={`#${m.sym}`} />
          </svg>
          <div className="say" key={season}>
            {m.say}
          </div>
        </div>
      ) : null}
    </>
  );
}
