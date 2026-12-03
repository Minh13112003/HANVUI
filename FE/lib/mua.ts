// Chủ đề theo mùa, kiểu nút và công tắc hiệu ứng. Lưu ở máy người dùng (không qua máy chủ).
// Giá trị đặt lên <html> (data-season, data-btn) để theme-mua.css đổi màu; đoạn chống nháy ở layout.tsx đặt lại từ đầu.

export type Season = 'default' | 'winter' | 'autumn' | 'tet';
export type BtnStyle = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export const SEASONS: { id: Season; name: string; cols: [string, string, string] }[] = [
  { id: 'default', name: 'Biển & Trời', cols: ['#1565c0', '#29b6f6', '#eef8ff'] },
  { id: 'winter', name: 'Mùa đông', cols: ['#1a7fe8', '#8fd0ff', '#d4e7fa'] },
  { id: 'autumn', name: 'Mùa thu', cols: ['#b5653a', '#e0a35c', '#f5efe6'] },
  { id: 'tet', name: 'Tết', cols: ['#c8102e', '#ffc72c', '#fff4f0'] },
];

export const BTN_STYLES: { id: BtnStyle; name: string; note: string }[] = [
  { id: 'A', name: 'Mặc định', note: 'Như hiện tại' },
  { id: 'B', name: 'Neon đặc', note: 'Nút chính có quầng sáng' },
  { id: 'C', name: 'Neon viền', note: 'Chỉ có viền phát sáng' },
  { id: 'D', name: 'Viền chạy', note: 'Viền nhiều màu xoay vòng' },
  { id: 'E', name: 'Kính mờ', note: 'Trong như kính' },
  { id: 'F', name: 'Nổi 3D', note: 'Bấm lún như phím thật' },
];

const KEY_SEASON = 'hv.season';
const KEY_BTN = 'hv.btn';
const KEY_FX = 'hv.fx';
export const MUA_EVENT = 'hv-mua';

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, v: string) {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* trình duyệt chặn lưu: vẫn đổi được trong phiên này */
  }
}

export function getSeason(): Season {
  const v = read(KEY_SEASON);
  return v === 'winter' || v === 'autumn' || v === 'tet' ? v : 'default';
}
export function getBtn(): BtnStyle {
  const v = read(KEY_BTN);
  return v === 'B' || v === 'C' || v === 'D' || v === 'E' || v === 'F' ? v : 'A';
}
/** Hiệu ứng: người dùng chọn thì theo lựa chọn; chưa chọn thì bật, trừ khi máy bật "Giảm chuyển động". */
export function getFx(): boolean {
  const v = read(KEY_FX);
  if (v === '1') return true;
  if (v === '0') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function announce() {
  window.dispatchEvent(new Event(MUA_EVENT));
}

export function setSeason(s: Season) {
  write(KEY_SEASON, s);
  const el = document.documentElement;
  if (s === 'default') el.removeAttribute('data-season');
  else el.setAttribute('data-season', s);
  announce();
}
export function setBtn(b: BtnStyle) {
  write(KEY_BTN, b);
  const el = document.documentElement;
  if (b === 'A') el.removeAttribute('data-btn');
  else el.setAttribute('data-btn', b);
  announce();
}
export function setFx(on: boolean) {
  write(KEY_FX, on ? '1' : '0');
  announce();
}
