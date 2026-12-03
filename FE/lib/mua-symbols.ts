// Linh vật và biểu tượng mùa (SVG nhúng sẵn, lấy từ bản mẫu đã duyệt). Dùng qua <use href="#penguin"> v.v.
export const MUA_SYMBOLS = `    <symbol id="hoa" viewBox="0 0 80 92"><ellipse cx="40" cy="88" rx="20" ry="3.2" fill="#000" opacity=".14"/><path d="M34 66v15M46 66v15" stroke="#1f4fa0" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="32.5" cy="84" rx="6" ry="3.2" fill="#f7a21b"/><ellipse cx="47.5" cy="84" rx="6" ry="3.2" fill="#f7a21b"/><path transform="translate(40 38) rotate(0)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#e8242c" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(45)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#f7a21b" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(90)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#fcc419" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(135)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#8dc63f" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(180)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#2e9e48" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(225)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#1f4fa0" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(270)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#6b3fa0" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><path transform="translate(40 38) rotate(315)" d="M0 0C-11-7-12-24 0-31 12-24 11-7 0 0Z" fill="#d6218f" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/><circle cx="40" cy="38" r="14.5" fill="#fff"/><circle cx="34.5" cy="36" r="2" fill="#2b2b36"/><circle cx="45.5" cy="36" r="2" fill="#2b2b36"/><circle cx="35.1" cy="35.3" r=".7" fill="#fff"/><circle cx="46.1" cy="35.3" r=".7" fill="#fff"/><path d="M35 42c2.6 3.6 7.4 3.6 10 0" fill="none" stroke="#2b2b36" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="30.5" cy="41" rx="2.6" ry="1.7" fill="#ff8aa8" opacity=".55"/><ellipse cx="49.5" cy="41" rx="2.6" ry="1.7" fill="#ff8aa8" opacity=".55"/><path d="M68 50c4-2 5-6 5-10" fill="none" stroke="#1f4fa0" stroke-width="3" stroke-linecap="round"/><path d="M73 40V25" stroke="#1f4fa0" stroke-width="1.4" stroke-linecap="round"/><path d="M73 25l6.5 2.6L73 30.2z" fill="#e8242c"/></symbol>
    <symbol id="ic-mai" viewBox="0 0 24 24"><g fill="currentColor"><circle cx="12.00" cy="6.80" r="3.7"/><circle cx="16.95" cy="10.39" r="3.7"/><circle cx="15.06" cy="16.21" r="3.7"/><circle cx="8.94" cy="16.21" r="3.7"/><circle cx="7.05" cy="10.39" r="3.7"/></g><circle cx="12" cy="12" r="2.3" fill="#8f1d24"/></symbol>
    <symbol id="de" viewBox="0 0 80 92">
      <ellipse cx="40" cy="88" rx="22" ry="3.5" fill="#3a0f10" opacity=".18"/>
      <ellipse cx="40" cy="63" rx="21" ry="23" fill="#fff4e2"/>
      <g class="chan chan-a"><rect x="27" y="76" width="8" height="8" rx="3" fill="#fff4e2"/><ellipse cx="31" cy="85" rx="6" ry="3" fill="#5b3a29"/></g>
      <g class="chan chan-b"><rect x="45" y="76" width="8" height="8" rx="3" fill="#fff4e2"/><ellipse cx="49" cy="85" rx="6" ry="3" fill="#5b3a29"/></g>
      <path d="M31 22C25 12 29 5 36 9" fill="none" stroke="#e8b13a" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M49 22C55 12 51 5 44 9" fill="none" stroke="#e8b13a" stroke-width="4.2" stroke-linecap="round"/>
      <ellipse cx="21" cy="33" rx="9.5" ry="4.6" transform="rotate(24 21 33)" fill="#fff4e2"/>
      <ellipse cx="21" cy="33" rx="6" ry="2.6" transform="rotate(24 21 33)" fill="#f7b7b0"/>
      <ellipse cx="59" cy="33" rx="9.5" ry="4.6" transform="rotate(-24 59 33)" fill="#fff4e2"/>
      <ellipse cx="59" cy="33" rx="6" ry="2.6" transform="rotate(-24 59 33)" fill="#f7b7b0"/>
      <circle cx="40" cy="35" r="16.5" fill="#fff4e2"/>
      <circle cx="56.00" cy="19.40" r="2.3" fill="#ffd23f"/><circle cx="58.47" cy="21.20" r="2.3" fill="#ffd23f"/><circle cx="57.53" cy="24.10" r="2.3" fill="#ffd23f"/><circle cx="54.47" cy="24.10" r="2.3" fill="#ffd23f"/><circle cx="53.53" cy="21.20" r="2.3" fill="#ffd23f"/><circle cx="56" cy="22" r="1.2" fill="#e8731a"/>
      <circle cx="34" cy="33" r="2.8" fill="#2b1a14"/><circle cx="46" cy="33" r="2.8" fill="#2b1a14"/>
      <circle cx="35" cy="32" r="1" fill="#fff"/><circle cx="47" cy="32" r="1" fill="#fff"/>
      <circle cx="28.5" cy="40" r="2.6" fill="#ffb3b0" opacity=".8"/><circle cx="51.5" cy="40" r="2.6" fill="#ffb3b0" opacity=".8"/>
      <ellipse cx="40" cy="42" rx="8" ry="6" fill="#ffe3c4"/>
      <ellipse cx="40" cy="39.5" rx="2.3" ry="1.5" fill="#8a4b3a"/>
      <path d="M36.5 44c1.8 2 5.2 2 7 0" fill="none" stroke="#8a4b3a" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M37 48Q40 57 43 48Z" fill="#f1d3ae"/>
      <path d="M24 52C32 58 48 58 56 52L57 58C48 64 32 64 23 58Z" fill="#d0021b"/>
      <path d="M50 58l6 12-5 1-4-11z" fill="#a3011a"/>
      <circle cx="30" cy="57" r="1.1" fill="#f5c542"/><circle cx="40" cy="60" r="1.1" fill="#f5c542"/><circle cx="48" cy="57" r="1.1" fill="#f5c542"/>
      <rect x="55" y="62" width="14" height="19" rx="2" fill="#d7263d" stroke="#f5c542" stroke-width="1.2"/>
      <circle cx="62" cy="71" r="3.2" fill="#f5c542"/><path d="M60.4 71h3.2M62 69.4v3.2" stroke="#c98a10" stroke-width=".9"/>
      <ellipse cx="55" cy="72" rx="3.6" ry="3.2" fill="#fff4e2"/>
    </symbol>
    <symbol id="penguin" viewBox="0 0 80 92">
      <ellipse cx="40" cy="88" rx="22" ry="3.5" fill="#0e2742" opacity=".18"/>
      <path d="M16 60c-6 4-9 10-8 13 4-1 8-5 10-9z" fill="#1b2a3d"/>
      <path d="M64 60c6 4 9 10 8 13-4-1-8-5-10-9z" fill="#1b2a3d"/>
      <ellipse cx="40" cy="56" rx="25" ry="30" fill="#1b2a3d"/>
      <ellipse cx="40" cy="61" rx="17" ry="23" fill="#ffffff"/>
      <ellipse cx="40" cy="31" rx="19" ry="17" fill="#1b2a3d"/>
      <path d="M27 33c0-8 6-12 13-12s13 4 13 12c0 6-6 9-13 9s-13-3-13-9z" fill="#ffffff"/>
      <circle cx="34" cy="31" r="3" fill="#1b2a3d"/><circle cx="46" cy="31" r="3" fill="#1b2a3d"/>
      <circle cx="35" cy="30" r="1" fill="#fff"/><circle cx="47" cy="30" r="1" fill="#fff"/>
      <circle cx="29" cy="37" r="2.6" fill="#ffb3c1" opacity=".8"/><circle cx="51" cy="37" r="2.6" fill="#ffb3c1" opacity=".8"/>
      <path d="M36 36l4 5 4-5z" fill="#ff9f1c"/>
      <path d="M21 22c2-11 10-16 19-16s17 5 19 16c-6-3-12-4-19-4s-13 1-19 4z" fill="#1d7cf2"/>
      <rect x="20" y="19" width="40" height="6" rx="3" fill="#e6f4ff"/>
      <circle cx="40" cy="5" r="5" fill="#ffffff"/>
      <path d="M22 46c6 4 30 4 36 0v7c-6 4-30 4-36 0z" fill="#d0021b"/>
      <path d="M50 50l7 15-6 1-5-14z" fill="#b30118"/>
      <ellipse cx="31" cy="86" rx="7" ry="3" fill="#ff9f1c"/><ellipse cx="49" cy="86" rx="7" ry="3" fill="#ff9f1c"/>
    </symbol>
    <!-- Sóc BenThanh: đuôi xù cuộn, quàng khăn đỏ thương hiệu, ôm hạt dẻ (quay mặt sang phải) -->
    <symbol id="squirrel" viewBox="0 0 80 92">
      <ellipse cx="44" cy="88" rx="22" ry="3.5" fill="#3a2214" opacity=".2"/>
      <path d="M38 80C14 82 2 60 8 40C13 23 30 15 40 24C47 31 44 44 35 45C28 46 26 38 31 36" fill="none" stroke="#a8714c" stroke-width="15" stroke-linecap="round"/>
      <path d="M38 80C14 82 2 60 8 40C13 23 30 15 40 24" fill="none" stroke="#d9a273" stroke-width="7" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="48" cy="64" rx="15" ry="19" fill="#c98a5a"/>
      <ellipse cx="52" cy="68" rx="8.5" ry="12.5" fill="#f5e3cc"/>
      <path d="M48 27 L49 14 L57 25Z" fill="#a8714c"/>
      <path d="M50 24 L51 18 L55 24Z" fill="#ecc6a8"/>
      <circle cx="55" cy="38" r="14" fill="#c98a5a"/>
      <ellipse cx="64" cy="42" rx="7.5" ry="5.8" fill="#f5e3cc"/>
      <circle cx="70.5" cy="40.5" r="2.1" fill="#3a2214"/>
      <circle cx="59" cy="35" r="2.7" fill="#2a1a10"/>
      <circle cx="60" cy="34" r=".9" fill="#fff"/>
      <circle cx="60" cy="45" r="2.5" fill="#ffb3a0" opacity=".75"/>
      <path d="M42 49C48 54 60 54 65 48L66 54C60 60 47 60 41 55Z" fill="#d0021b"/>
      <path d="M44 55l-4 12 5 1 3-11z" fill="#b30118"/>
      <ellipse cx="66" cy="63" rx="4.3" ry="5.2" fill="#c49a62"/>
      <path d="M61 60.5C61 57 71 57 71 60.5C71 62 61 62 61 60.5Z" fill="#6e4a30"/>
      <ellipse cx="62" cy="64" rx="3.2" ry="2.6" fill="#a8714c"/>
      <ellipse cx="42" cy="84" rx="6.5" ry="3" fill="#a8714c"/>
      <ellipse cx="56" cy="84" rx="6.5" ry="3" fill="#a8714c"/>
    </symbol>
    <symbol id="ic-flake" viewBox="0 0 24 24"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.5.3L6 14M20 13.5l-3.5-.3L18 10M4 13.5l3.5-.3L6 10M20 10.5l-3.5.3L18 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>`;
