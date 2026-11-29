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

  return { mallet, bear, rabbit };
})();
