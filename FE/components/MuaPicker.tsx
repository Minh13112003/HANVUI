'use client';
// Ô chọn chủ đề màu (Biển & Trời, Đông, Thu, Tết), kiểu nút (6 kiểu) và công tắc hiệu ứng, đặt ở Tài khoản.
import { useEffect, useState } from 'react';
import { BTN_STYLES, getBtn, getFx, getSeason, MUA_EVENT, SEASONS, setBtn, setFx, setSeason, type BtnStyle, type Season } from '@/lib/mua';

export default function MuaPicker() {
  const [season, setSeasonState] = useState<Season>('default');
  const [btn, setBtnState] = useState<BtnStyle>('A');
  const [fx, setFxState] = useState(true);

  useEffect(() => {
    const sync = () => {
      setSeasonState(getSeason());
      setBtnState(getBtn());
      setFxState(getFx());
    };
    sync();
    window.addEventListener(MUA_EVENT, sync);
    return () => window.removeEventListener(MUA_EVENT, sync);
  }, []);

  return (
    <section className="card acc-theme" aria-label="Chủ đề và kiểu nút">
      <h2 style={{ margin: 0 }}>Chủ đề màu</h2>
      <div className="mua-grid" role="radiogroup" aria-label="Chủ đề màu">
        {SEASONS.map((s) => (
          <button key={s.id} role="radio" aria-checked={season === s.id} className={`mua-th ${season === s.id ? 'on' : ''}`} onClick={() => setSeason(s.id)}>
            <span className="mua-sw">
              {s.cols.map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            <b>{s.name}</b>
          </button>
        ))}
      </div>

      <h2 style={{ margin: '6px 0 0' }}>Kiểu nút</h2>
      <div className="mua-grid" role="radiogroup" aria-label="Kiểu nút">
        {BTN_STYLES.map((b) => (
          <button key={b.id} role="radio" aria-checked={btn === b.id} className={`mua-th ${btn === b.id ? 'on' : ''}`} onClick={() => setBtn(b.id)}>
            <span className="chip on">{b.name}</span>
            <small>{b.note}</small>
          </button>
        ))}
      </div>

      <div className="row" style={{ justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div>
          <b style={{ fontSize: 14 }}>Hiệu ứng theo mùa</b>
          <div className="muted" style={{ fontSize: 12.5 }}>
            Tuyết, lá, hoa rơi và hiệu ứng định kỳ (chỉ có ở Đông, Thu, Tết). Tự tắt khi máy bật "Giảm chuyển động".
          </div>
        </div>
        <button role="switch" aria-checked={fx} aria-label="Bật tắt hiệu ứng theo mùa" className="mua-sw-btn" data-on={fx ? '1' : '0'} onClick={() => setFx(!fx)} />
      </div>
    </section>
  );
}
