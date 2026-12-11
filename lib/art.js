// ציורים מקוריים (SVG): פטיש יריד, דובי מנהל קרקס, ארנב בכובע.
// אפשר להחליף כל אחד מהם בתמונה משלכם — ראו SETUP.md.

window.FairArt = (function () {
  // כתובת התיקייה הראשית של האתר (lib/.. ) — כדי שתמונה תעבוד גם מהלפטופ וגם מהטלפון
  const ROOT = new URL("../", document.currentScript ? document.currentScript.src : location.href);
  const mallet = (id = "m") => `
<svg viewBox="0 0 220 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="פטיש">
  <defs>
    <linearGradient id="${id}wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9773f"/><stop offset=".45" stop-color="#8a4f24"/><stop offset="1" stop-color="#5c3014"/>
    </linearGradient>
    <linearGradient id="${id}gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff1b0"/><stop offset=".35" stop-color="#f2c14e"/><stop offset=".8" stop-color="#b8861b"/><stop offset="1" stop-color="#8a6212"/>
    </linearGradient>
    <linearGradient id="${id}red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff5a4f"/><stop offset="1" stop-color="#a5121b"/>
    </linearGradient>
    <pattern id="${id}stripe" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="22" height="22" fill="#fff4dc"/><rect width="11" height="22" fill="#d81f2a"/>
    </pattern>
    <linearGradient id="${id}shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".4" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity=".3"/>
    </linearGradient>
  </defs>
  <!-- handle -->
  <rect x="96" y="112" width="28" height="186" rx="10" fill="url(#${id}stripe)"/>
  <rect x="96" y="112" width="28" height="186" rx="10" fill="url(#${id}shade)"/>
  <circle cx="110" cy="304" r="18" fill="url(#${id}gold)" stroke="#6b4a0c" stroke-width="3"/>
  <circle cx="104" cy="298" r="5" fill="#fff8d6" opacity=".8"/>
  <!-- head -->
  <rect x="14" y="22" width="192" height="94" rx="20" fill="url(#${id}wood)" stroke="#3b1d0a" stroke-width="4"/>
  <path d="M40 44 C80 38 140 52 182 42 M36 70 C90 64 130 80 186 70 M42 96 C88 90 140 102 180 94" stroke="#4a250e" stroke-width="3" fill="none" opacity=".45"/>
  <rect x="14" y="18" width="34" height="102" rx="12" fill="url(#${id}gold)" stroke="#6b4a0c" stroke-width="4"/>
  <rect x="172" y="18" width="34" height="102" rx="12" fill="url(#${id}gold)" stroke="#6b4a0c" stroke-width="4"/>
  <rect x="88" y="20" width="44" height="98" fill="url(#${id}red)" stroke="#6b0a10" stroke-width="3"/>
  <path d="M110 46 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="url(#${id}gold)" stroke="#6b4a0c" stroke-width="2"/>
  <rect x="20" y="26" width="8" height="84" rx="4" fill="#fff" opacity=".45"/>
  <rect x="178" y="26" width="8" height="84" rx="4" fill="#fff" opacity=".45"/>
</svg>`;

  const bear = () => {
    const img = (window.FAIR_CONFIG || {}).PRIZE_IMAGE;
    if (img) return `<img src="${new URL(img, ROOT)}" alt="פרס" style="width:100%;display:block">`;
    return bearSvg();
  };

  const bearSvg = () => `
<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="דובי">
  <defs>
    <radialGradient id="bfur" cx=".45" cy=".35" r=".7">
      <stop offset="0" stop-color="#d49a5c"/><stop offset=".7" stop-color="#a8692f"/><stop offset="1" stop-color="#7d4a1d"/>
    </radialGradient>
    <linearGradient id="bjacket" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e0262f"/><stop offset="1" stop-color="#8f0f17"/>
    </linearGradient>
    <linearGradient id="bgold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#e6b23a"/><stop offset="1" stop-color="#a87a12"/>
    </linearGradient>
  </defs>
  <!-- legs / feet -->
  <ellipse cx="92" cy="350" rx="52" ry="40" fill="url(#bfur)"/>
  <ellipse cx="208" cy="350" rx="52" ry="40" fill="url(#bfur)"/>
  <ellipse cx="86" cy="358" rx="30" ry="26" fill="#f3dcc0"/>
  <ellipse cx="214" cy="358" rx="30" ry="26" fill="#f3dcc0"/>
  <!-- arms -->
  <ellipse cx="62" cy="282" rx="30" ry="56" transform="rotate(18 62 282)" fill="url(#bjacket)"/>
  <ellipse cx="238" cy="282" rx="30" ry="56" transform="rotate(-18 238 282)" fill="url(#bjacket)"/>
  <circle cx="50" cy="326" r="22" fill="url(#bfur)"/>
  <circle cx="250" cy="326" r="22" fill="url(#bfur)"/>
  <!-- body / jacket -->
  <path d="M78 240 Q150 205 222 240 L238 330 Q150 362 62 330 Z" fill="url(#bjacket)"/>
  <path d="M120 232 L150 330 L180 232 Q150 222 120 232Z" fill="#1d1d24"/>
  <path d="M132 232 L150 290 L168 232 Q150 226 132 232Z" fill="#fff8ef"/>
  <path d="M120 232 L150 330 M180 232 L150 330" stroke="url(#bgold)" stroke-width="5" fill="none"/>
  <g fill="url(#bgold)"><circle cx="150" cy="300" r="5"/><circle cx="150" cy="318" r="5"/></g>
  <g stroke="url(#bgold)" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M100 262 q-10 6 0 12 M100 282 q-10 6 0 12 M100 302 q-10 6 0 12"/>
    <path d="M200 262 q10 6 0 12 M200 282 q10 6 0 12 M200 302 q10 6 0 12"/>
  </g>
  <!-- bow tie -->
  <path d="M150 238 L118 222 L118 256 Z M150 238 L182 222 L182 256 Z" fill="#d81f2a" stroke="#7a0a10" stroke-width="2"/>
  <circle cx="150" cy="238" r="9" fill="#b3121b"/>
  <!-- ears -->
  <circle cx="86" cy="98" r="34" fill="url(#bfur)"/><circle cx="214" cy="98" r="34" fill="url(#bfur)"/>
  <circle cx="88" cy="100" r="18" fill="#f3dcc0"/><circle cx="212" cy="100" r="18" fill="#f3dcc0"/>
  <!-- head -->
  <circle cx="150" cy="150" r="84" fill="url(#bfur)"/>
  <ellipse cx="150" cy="186" rx="44" ry="34" fill="#f3dcc0"/>
  <ellipse cx="150" cy="172" rx="15" ry="11" fill="#2a1a12"/>
  <ellipse cx="146" cy="168" rx="5" ry="3" fill="#fff" opacity=".6"/>
  <path d="M150 183 v10 M130 196 q20 16 40 0" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="118" cy="140" r="10" fill="#1a1210"/><circle cx="182" cy="140" r="10" fill="#1a1210"/>
  <circle cx="121" cy="137" r="3.5" fill="#fff"/><circle cx="185" cy="137" r="3.5" fill="#fff"/>
  <ellipse cx="104" cy="176" rx="12" ry="7" fill="#ff8a7a" opacity=".45"/>
  <ellipse cx="196" cy="176" rx="12" ry="7" fill="#ff8a7a" opacity=".45"/>
  <!-- top hat -->
  <ellipse cx="150" cy="84" rx="78" ry="16" fill="#141418"/>
  <path d="M104 82 L110 6 Q150 -2 190 6 L196 82 Z" fill="#1d1d24"/>
  <path d="M106 62 L194 62 L196 80 L104 80 Z" fill="#d81f2a"/>
  <path d="M106 62 L194 62" stroke="url(#bgold)" stroke-width="3"/>
  <path d="M118 12 L114 60" stroke="#fff" stroke-width="5" opacity=".15" stroke-linecap="round"/>
</svg>`;

  const rabbit = () => `
<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ארנב בכובע">
  <defs>
    <linearGradient id="rhat" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7d0a12"/><stop offset=".4" stop-color="#d8212c"/><stop offset="1" stop-color="#6b0910"/>
    </linearGradient>
    <linearGradient id="rgold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#e6b23a"/><stop offset="1" stop-color="#a87a12"/>
    </linearGradient>
    <clipPath id="rclip"><path d="M0 0 H300 V196 H0 Z"/><ellipse cx="150" cy="196" rx="84" ry="22"/></clipPath>
  </defs>
  <!-- hat body -->
  <path d="M68 196 L84 330 Q150 348 216 330 L232 196 Z" fill="url(#rhat)"/>
  <path d="M78 286 Q150 304 222 286" stroke="url(#rgold)" stroke-width="10" fill="none"/>
  <path d="M90 214 L210 320 M210 214 L90 320" stroke="url(#rgold)" stroke-width="3" opacity=".8"/>
  <ellipse cx="150" cy="332" rx="68" ry="10" fill="url(#rgold)"/>
  <!-- brim back + inside -->
  <ellipse cx="150" cy="196" rx="108" ry="32" fill="url(#rgold)"/>
  <ellipse cx="150" cy="196" rx="86" ry="22" fill="#4a050b"/>
  <!-- rabbit -->
  <g clip-path="url(#rclip)">
    <ellipse cx="122" cy="64" rx="17" ry="56" transform="rotate(-10 122 64)" fill="#f2e6d6"/>
    <ellipse cx="178" cy="64" rx="17" ry="56" transform="rotate(10 178 64)" fill="#f2e6d6"/>
    <ellipse cx="122" cy="68" rx="8" ry="42" transform="rotate(-10 122 68)" fill="#f5b8b8"/>
    <ellipse cx="178" cy="68" rx="8" ry="42" transform="rotate(10 178 68)" fill="#f5b8b8"/>
    <ellipse cx="150" cy="170" rx="58" ry="60" fill="#f6ecdf"/>
    <circle cx="128" cy="160" r="8" fill="#1a1210"/><circle cx="172" cy="160" r="8" fill="#1a1210"/>
    <circle cx="130" cy="157" r="2.8" fill="#fff"/><circle cx="174" cy="157" r="2.8" fill="#fff"/>
    <path d="M144 178 h12 l-6 7 z" fill="#f08a9a"/>
    <path d="M150 185 v6 M140 194 q10 8 20 0" stroke="#7a5a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="114" cy="182" rx="10" ry="6" fill="#ff9aa0" opacity=".45"/>
    <ellipse cx="186" cy="182" rx="10" ry="6" fill="#ff9aa0" opacity=".45"/>
  </g>
  <!-- brim front -->
  <path d="M42 196 A108 32 0 0 0 258 196 L236 196 A86 22 0 0 1 64 196 Z" fill="url(#rgold)"/>
  <path d="M64 204 A90 24 0 0 0 236 204" stroke="#fff6cc" stroke-width="3" fill="none" opacity=".7"/>
</svg>`;


  // ===== פרסים לכל רמה =====
  const STAR = (cx, cy, R, r) => { let d = ""; for (let i = 0; i < 10; i++){ const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r : R; d += (i ? "L" : "M") + (cx + q * Math.cos(a)).toFixed(1) + " " + (cy + q * Math.sin(a)).toFixed(1); } return d + "Z"; };

  // חילזון עם עניבת פרפר קרקסית
  const snail = () => `
<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Snail with a circus bow tie">
  <defs>
    <radialGradient id="snShell" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffd36b"/><stop offset=".6" stop-color="#e0a23a"/><stop offset="1" stop-color="#9a5e14"/></radialGradient>
    <linearGradient id="snBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9e6a0"/><stop offset="1" stop-color="#86b45a"/></linearGradient>
  </defs>
  <path d="M30 222 Q40 196 92 192 L250 186 Q292 184 296 160 Q300 132 286 98 Q276 76 262 76 Q246 78 246 104 Q246 138 232 150 L120 156 Q50 160 30 222 Z" fill="url(#snBody)" stroke="#5d7f38" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="160" cy="226" rx="140" ry="12" fill="#000" opacity=".12"/>
  <circle cx="140" cy="118" r="88" fill="url(#snShell)" stroke="#7a4a10" stroke-width="6"/>
  <path d="M144.0 118.0 L144.4 118.5 L144.7 119.1 L144.9 119.7 L145.0 120.4 L145.0 121.2 L145.0 121.9 L144.8 122.7 L144.5 123.5 L144.0 124.3 L143.5 125.1 L142.8 125.8 L142.0 126.4 L141.1 127.0 L140.1 127.4 L139.0 127.8 L137.8 128.0 L136.6 128.0 L135.3 128.0 L134.0 127.7 L132.7 127.3 L131.5 126.7 L130.3 125.9 L129.1 125.0 L128.1 123.9 L127.1 122.7 L126.3 121.3 L125.6 119.8 L125.1 118.2 L124.8 116.5 L124.7 114.7 L124.8 112.9 L125.1 111.1 L125.6 109.3 L126.4 107.5 L127.3 105.8 L128.5 104.1 L129.9 102.6 L131.5 101.2 L133.3 100.0 L135.3 99.0 L137.4 98.2 L139.6 97.7 L141.9 97.4 L144.2 97.3 L146.6 97.6 L149.0 98.1 L151.4 98.9 L153.7 99.9 L155.9 101.3 L158.0 102.9 L159.9 104.8 L161.5 106.9 L163.0 109.3 L164.2 111.8 L165.1 114.5 L165.8 117.3 L166.1 120.2 L166.0 123.2 L165.7 126.1 L165.0 129.1 L163.9 132.0 L162.5 134.8 L160.8 137.5 L158.7 140.0 L156.4 142.3 L153.7 144.3 L150.9 146.0 L147.8 147.4 L144.5 148.5 L141.1 149.2 L137.6 149.5 L134.0 149.4 L130.4 148.9 L126.9 148.0 L123.4 146.7 L120.1 145.0 L116.9 142.9 L114.0 140.4 L111.4 137.6 L109.0 134.5 L107.0 131.1 L105.4 127.4 L104.1 123.5 L103.4 119.5 L103.0 115.4 L103.2 111.2 L103.8 107.1 L104.9 102.9 L106.4 98.9 L108.4 95.1 L110.9 91.4 L113.8 88.1 L117.1 85.0 L120.7 82.3 L124.7 80.0 L128.9 78.2 L133.3 76.8 L137.9 75.9 L142.7 75.6 L147.4 75.8 L152.2 76.5 L156.9 77.7 L161.5 79.5 L165.9 81.9 L170.0 84.7 L173.8 88.0 L177.3 91.7 L180.3 95.8 L182.9 100.3 L185.0 105.1 L186.5 110.1 L187.5 115.3 L187.9 120.7 L187.7 126.1 L186.8 131.4 L185.4 136.7 L183.4 141.8 L180.8 146.8 L177.6 151.4 L173.9 155.7 L169.7 159.5 L165.1 162.9 L160.1 165.8 L154.7 168.1 L149.1 169.8 L143.3 170.9 L137.4 171.3 L131.4 171.1 L125.4 170.2 L119.6 168.6 L113.9 166.3 L108.4 163.4 L103.3 159.9 L98.6 155.8 L94.3 151.2 L90.5 146.1 L87.4 140.6 L84.8 134.7 L82.9 128.5 L81.7 122.1 L81.2 115.5 L81.5 108.9 L82.5 102.4 L84.2 95.9 L86.7 89.6 L89.9 83.7 L93.7 78.0 L98.2 72.8 L103.2 68.1 L108.8 64.0 L114.9 60.5 L121.3 57.7 L128.1 55.6 L135.1 54.3 L142.2 53.8 L149.4 54.0 L156.6 55.1 L163.7 57.0 L170.5 59.7 L177.0 63.1 L183.2 67.3 L188.8 72.1 L194.0 77.6 L198.5 83.7 L202.3 90.3 L205.3 97.3 L207.6 104.6 L209.1 112.2 L209.7 119.9 L209.4 127.8 L208.3 135.5 L206.3 143.2 L203.4 150.6 L199.7 157.7 L195.2 164.3 L190.0 170.5 L184.0 176.0 L177.5 180.9 L170.4 185.0 L162.9 188.4" fill="none" stroke="#c8202a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M262 80 Q256 40 238 22 M276 80 Q284 38 300 24" stroke="#5d7f38" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="236" cy="20" r="11" fill="#fff" stroke="#5d7f38" stroke-width="4"/><circle cx="238" cy="21" r="5" fill="#1a1210"/>
  <circle cx="302" cy="22" r="11" fill="#fff" stroke="#5d7f38" stroke-width="4"/><circle cx="300" cy="23" r="5" fill="#1a1210"/>
  <path d="M262 112 q12 10 24 0" stroke="#3d5a22" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="258" cy="102" rx="7" ry="4" fill="#ff9aa0" opacity=".6"/><ellipse cx="290" cy="102" rx="7" ry="4" fill="#ff9aa0" opacity=".6"/>
  <g transform="translate(270 146)">
    <path d="M0 0 L-34 -20 L-34 20 Z M0 0 L34 -20 L34 20 Z" fill="#c8202a" stroke="#7e1018" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-22" cy="-6" r="4" fill="#fff"/><circle cx="-24" cy="9" r="4" fill="#fff"/><circle cx="22" cy="-6" r="4" fill="#fff"/><circle cx="24" cy="9" r="4" fill="#fff"/>
    <circle cx="0" cy="0" r="9" fill="#f5c344" stroke="#7e1018" stroke-width="3"/>
  </g>
</svg>`;

  // דובי חמוד עם בנדנה אדומה וכוכב לבן
  const teddy = () => `
<svg viewBox="0 0 300 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teddy bear with a red bandana">
  <defs><radialGradient id="tdFur" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#d49a5c"/><stop offset=".7" stop-color="#a8692f"/><stop offset="1" stop-color="#7d4a1d"/></radialGradient></defs>
  <ellipse cx="92" cy="300" rx="50" ry="36" fill="url(#tdFur)"/><ellipse cx="208" cy="300" rx="50" ry="36" fill="url(#tdFur)"/>
  <ellipse cx="88" cy="306" rx="28" ry="22" fill="#f3dcc0"/><ellipse cx="212" cy="306" rx="28" ry="22" fill="#f3dcc0"/>
  <ellipse cx="150" cy="250" rx="92" ry="78" fill="url(#tdFur)"/>
  <ellipse cx="150" cy="262" rx="50" ry="44" fill="#f3dcc0"/>
  <ellipse cx="66" cy="236" rx="28" ry="46" transform="rotate(20 66 236)" fill="url(#tdFur)"/>
  <ellipse cx="234" cy="236" rx="28" ry="46" transform="rotate(-20 234 236)" fill="url(#tdFur)"/>
  <circle cx="84" cy="66" r="32" fill="url(#tdFur)"/><circle cx="216" cy="66" r="32" fill="url(#tdFur)"/>
  <circle cx="86" cy="68" r="17" fill="#f3dcc0"/><circle cx="214" cy="68" r="17" fill="#f3dcc0"/>
  <circle cx="150" cy="116" r="82" fill="url(#tdFur)"/>
  <ellipse cx="150" cy="148" rx="42" ry="32" fill="#f3dcc0"/>
  <ellipse cx="150" cy="134" rx="15" ry="11" fill="#2a1a12"/><ellipse cx="146" cy="130" rx="5" ry="3" fill="#fff" opacity=".6"/>
  <path d="M150 145 v10 M130 158 q20 16 40 0" stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="118" cy="104" r="10" fill="#1a1210"/><circle cx="182" cy="104" r="10" fill="#1a1210"/>
  <circle cx="121" cy="101" r="3.5" fill="#fff"/><circle cx="185" cy="101" r="3.5" fill="#fff"/>
  <ellipse cx="104" cy="140" rx="12" ry="7" fill="#ff8a7a" opacity=".45"/><ellipse cx="196" cy="140" rx="12" ry="7" fill="#ff8a7a" opacity=".45"/>
  <path d="M80 186 Q150 208 220 186 L206 204 L150 262 L94 204 Z" fill="#c8202a" stroke="#7e1018" stroke-width="4" stroke-linejoin="round"/>
  <path d="M80 186 Q150 208 220 186" fill="none" stroke="#e0303a" stroke-width="8"/>
  <path d="M206 196 l26 -14 l-6 26 z" fill="#c8202a" stroke="#7e1018" stroke-width="3" stroke-linejoin="round"/>
  <path d="${STAR(150, 222, 18, 7.5)}" fill="#fff"/>
</svg>`;

  // סנאי עם מגבעת קש עם פסים כחול-לבן וסרט אדום
  const squirrel = () => `
<svg viewBox="0 0 320 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Squirrel in a striped boater hat">
  <defs>
    <linearGradient id="sqFur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e08a3c"/><stop offset="1" stop-color="#a6541c"/></linearGradient>
    <clipPath id="sqBand"><rect x="88" y="34" width="124" height="34"/></clipPath>
  </defs>
  <path d="M206 300 C300 300 318 210 286 150 C262 104 286 70 262 40 C246 22 214 30 214 62 C214 96 252 120 236 176 C226 212 200 236 196 270 Z" fill="url(#sqFur)" stroke="#7a3c12" stroke-width="5" stroke-linejoin="round"/>
  <path d="M244 72 C268 96 256 128 270 160" stroke="#f3c48e" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="140" cy="250" rx="74" ry="70" fill="url(#sqFur)"/>
  <ellipse cx="140" cy="262" rx="42" ry="46" fill="#f6dcb4"/>
  <ellipse cx="100" cy="312" rx="32" ry="16" fill="#a6541c"/><ellipse cx="180" cy="312" rx="32" ry="16" fill="#a6541c"/>
  <ellipse cx="114" cy="226" rx="16" ry="24" transform="rotate(25 114 226)" fill="#c46c2a"/><ellipse cx="166" cy="226" rx="16" ry="24" transform="rotate(-25 166 226)" fill="#c46c2a"/>
  <ellipse cx="140" cy="224" rx="16" ry="20" fill="#8a5a2a"/><ellipse cx="140" cy="216" rx="12" ry="5" fill="#6a4220"/>
  <path d="M96 84 L82 40 L118 70 Z M184 84 L198 40 L162 70 Z" fill="url(#sqFur)" stroke="#7a3c12" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="140" cy="132" rx="72" ry="66" fill="url(#sqFur)"/>
  <ellipse cx="140" cy="158" rx="40" ry="30" fill="#f6dcb4"/>
  <circle cx="114" cy="122" r="10" fill="#1a1210"/><circle cx="166" cy="122" r="10" fill="#1a1210"/>
  <circle cx="117" cy="119" r="3.5" fill="#fff"/><circle cx="169" cy="119" r="3.5" fill="#fff"/>
  <ellipse cx="140" cy="146" rx="9" ry="7" fill="#3a2216"/>
  <path d="M140 153 v8 M126 164 q14 10 28 0" stroke="#3a2216" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <rect x="133" y="164" width="14" height="12" rx="2" fill="#fff" stroke="#3a2216" stroke-width="2"/>
  <ellipse cx="98" cy="152" rx="11" ry="6" fill="#ff8a7a" opacity=".45"/><ellipse cx="182" cy="152" rx="11" ry="6" fill="#ff8a7a" opacity=".45"/>
  <ellipse cx="150" cy="72" rx="86" ry="14" fill="#f0d79a" stroke="#a8761a" stroke-width="4" transform="rotate(-6 150 72)"/>
  <g transform="rotate(-6 150 50)">
    <rect x="88" y="34" width="124" height="34" rx="4" fill="#fff" stroke="#16213e" stroke-width="4"/>
    <g clip-path="url(#sqBand)"><rect x="88" y="34" width="16" height="34" fill="#2a5db0"/><rect x="120" y="34" width="16" height="34" fill="#2a5db0"/><rect x="152" y="34" width="16" height="34" fill="#2a5db0"/><rect x="184" y="34" width="16" height="34" fill="#2a5db0"/></g>
    <rect x="88" y="54" width="124" height="12" fill="#c8202a"/>
    <rect x="88" y="30" width="124" height="8" rx="4" fill="#f0d79a" stroke="#a8761a" stroke-width="3"/>
  </g>
</svg>`;

  // ארנב שיוצא מכובע, בתלבושת מירוצים אדומה
  const racerRabbit = () => `
<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rabbit in a red racing suit coming out of a top hat">
  <defs>
    <linearGradient id="rrHat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#121218"/><stop offset=".45" stop-color="#2c2c38"/><stop offset="1" stop-color="#0e0e12"/></linearGradient>
    <linearGradient id="rrGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#e6b23a"/><stop offset="1" stop-color="#a87a12"/></linearGradient>
    <clipPath id="rrClip"><path d="M0 0 H300 V250 H0 Z"/><ellipse cx="150" cy="250" rx="84" ry="22"/></clipPath>
  </defs>
  <path d="M66 250 L82 360 Q150 378 218 360 L234 250 Z" fill="url(#rrHat)"/>
  <path d="M74 320 Q150 338 226 320" stroke="#c8202a" stroke-width="14" fill="none"/>
  <ellipse cx="150" cy="250" rx="108" ry="32" fill="url(#rrGold)"/>
  <ellipse cx="150" cy="250" rx="86" ry="22" fill="#0b0b10"/>
  <g clip-path="url(#rrClip)">
    <ellipse cx="124" cy="60" rx="17" ry="56" transform="rotate(-12 124 60)" fill="#f2e6d6"/>
    <ellipse cx="176" cy="60" rx="17" ry="56" transform="rotate(12 176 60)" fill="#f2e6d6"/>
    <ellipse cx="124" cy="64" rx="8" ry="42" transform="rotate(-12 124 64)" fill="#f5b8b8"/>
    <ellipse cx="176" cy="64" rx="8" ry="42" transform="rotate(12 176 64)" fill="#f5b8b8"/>
    <path d="M86 300 Q86 214 150 210 Q214 214 214 300 Z" fill="#c8202a" stroke="#7e1018" stroke-width="4"/>
    <path d="M136 212 L136 300 M164 212 L164 300" stroke="#fff" stroke-width="8"/>
    <path d="M118 214 Q150 232 182 214" fill="none" stroke="#1d1d24" stroke-width="8" stroke-linecap="round"/>
    <circle cx="112" cy="262" r="16" fill="#fff"/><text x="112" y="269" font-size="20" font-weight="700" text-anchor="middle" fill="#c8202a" font-family="Fredoka, sans-serif">1</text>
    <ellipse cx="150" cy="160" rx="56" ry="56" fill="#f6ecdf"/>
    <rect x="100" y="118" width="100" height="22" rx="11" fill="#1d1d24"/>
    <circle cx="128" cy="129" r="13" fill="#9fd6ff" stroke="#1d1d24" stroke-width="5"/><circle cx="172" cy="129" r="13" fill="#9fd6ff" stroke="#1d1d24" stroke-width="5"/>
    <circle cx="124" cy="125" r="4" fill="#fff"/><circle cx="168" cy="125" r="4" fill="#fff"/>
    <circle cx="130" cy="164" r="7" fill="#1a1210"/><circle cx="170" cy="164" r="7" fill="#1a1210"/>
    <circle cx="132" cy="162" r="2.5" fill="#fff"/><circle cx="172" cy="162" r="2.5" fill="#fff"/>
    <path d="M144 178 h12 l-6 7 z" fill="#f08a9a"/>
    <path d="M150 185 v6 M136 192 q14 12 28 0" stroke="#7a5a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="114" cy="182" rx="10" ry="6" fill="#ff9aa0" opacity=".45"/><ellipse cx="186" cy="182" rx="10" ry="6" fill="#ff9aa0" opacity=".45"/>
  </g>
  <path d="M42 250 A108 32 0 0 0 258 250 L236 250 A86 22 0 0 1 64 250 Z" fill="url(#rrGold)"/>
  <path d="M64 258 A90 24 0 0 0 236 258" stroke="#fff6cc" stroke-width="3" fill="none" opacity=".7"/>
</svg>`;

  const prize = (key) => ({ snail, teddy, squirrel, rabbit: racerRabbit }[key] || snail)();

  return { mallet, bear, rabbit, snail, teddy, squirrel, racerRabbit, prize };

})();
