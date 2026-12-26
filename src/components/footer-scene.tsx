"use client";

/**
 * Footer neighborhood scene — custom inline SVG illustration.
 * Animated via CSS classes (fsc-*) defined in globals.css.
 * Brand palette only: #770101, #5F0001, #9F7070, #F5EEE7, neutral creams.
 */
export function FooterScene() {
  return (
    <svg
      viewBox="0 0 1440 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fsc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF7F2" />
          <stop offset="1" stopColor="#EADFD2" />
        </linearGradient>
        <linearGradient id="fsc-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2D6CC" />
          <stop offset="1" stopColor="#D9CBB9" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1440" height="400" fill="url(#fsc-sky)" />

      {/* sun */}
      <circle cx="1190" cy="76" r="44" fill="#9F7070" opacity="0.45" />

      {/* clouds */}
      <g className="fsc-cloud fsc-cloud-a" fill="#FFFFFF" opacity="0.9">
        <ellipse cx="180" cy="66" rx="52" ry="17" />
        <ellipse cx="218" cy="56" rx="36" ry="14" />
        <ellipse cx="144" cy="58" rx="30" ry="12" />
      </g>
      <g className="fsc-cloud fsc-cloud-b" fill="#FFFFFF" opacity="0.6">
        <ellipse cx="860" cy="118" rx="60" ry="15" />
        <ellipse cx="902" cy="108" rx="38" ry="12" />
      </g>

      {/* birds */}
      <g className="fsc-bird" stroke="#770101" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M430 92 q8 -8 16 0 q8 -8 16 0" />
        <path d="M512 62 q6 -6 12 0 q6 -6 12 0" />
      </g>

      {/* distant hills */}
      <path d="M0 252 Q220 196 460 240 T940 236 T1440 252 V400 H0 Z" fill="#9F7070" opacity="0.16" />
      <path d="M0 286 Q300 244 640 282 T1440 292 V400 H0 Z" fill="#770101" opacity="0.10" />

      {/* distant house silhouettes */}
      <g fill="#770101" opacity="0.14">
        <rect x="180" y="258" width="46" height="34" />
        <path d="M174 258 L203 238 L232 258 Z" />
        <rect x="300" y="266" width="38" height="26" />
        <path d="M295 266 L319 250 L343 266 Z" />
        <rect x="1080" y="262" width="44" height="32" />
        <path d="M1075 262 L1102 243 L1129 262 Z" />
        <rect x="1240" y="270" width="36" height="24" />
        <path d="M1235 270 L1258 255 L1281 270 Z" />
      </g>

      {/* ground */}
      <rect y="292" width="1440" height="108" fill="url(#fsc-ground)" />

      {/* winding road */}
      <path
        d="M660 400 C 700 372 760 366 830 348 C 910 326 990 334 1060 312 L 1150 312 C 1070 338 980 348 900 366 C 810 388 720 394 676 400 Z"
        fill="#F5EEE7"
        opacity="0.95"
      />

      {/* trees (back row) */}
      <g className="fsc-tree">
        <rect x="494" y="336" width="12" height="54" fill="#5F0001" />
        <circle cx="500" cy="316" r="33" fill="#9F7070" />
        <circle cx="482" cy="334" r="20" fill="#770101" opacity="0.7" />
        <circle cx="518" cy="332" r="18" fill="#770101" opacity="0.7" />
      </g>
      <g className="fsc-tree fsc-tree-b">
        <rect x="874" y="344" width="12" height="46" fill="#5F0001" />
        <circle cx="880" cy="330" r="28" fill="#9F7070" />
        <circle cx="864" cy="344" r="17" fill="#770101" opacity="0.7" />
        <circle cx="896" cy="342" r="15" fill="#770101" opacity="0.7" />
      </g>
      <g className="fsc-tree fsc-tree-c">
        <rect x="1044" y="350" width="12" height="40" fill="#5F0001" />
        <circle cx="1050" cy="338" r="26" fill="#9F7070" />
        <circle cx="1034" cy="350" r="15" fill="#770101" opacity="0.7" />
        <circle cx="1066" cy="348" r="14" fill="#770101" opacity="0.7" />
      </g>
      <g className="fsc-tree fsc-tree-b">
        <rect x="1324" y="338" width="12" height="52" fill="#5F0001" />
        <circle cx="1330" cy="318" r="30" fill="#9F7070" />
        <circle cx="1312" cy="336" r="19" fill="#770101" opacity="0.7" />
        <circle cx="1348" cy="334" r="17" fill="#770101" opacity="0.7" />
      </g>

      {/* apartment block A — left */}
      <g>
        <rect x="60" y="132" width="184" height="14" fill="#5F0001" />
        <rect x="70" y="146" width="164" height="244" fill="#770101" />
        <g fill="#F5EEE7" opacity="0.85">
          <rect x="94" y="168" width="32" height="20" />
          <rect x="144" y="168" width="32" height="20" />
          <rect x="194" y="168" width="32" height="20" />
          <rect x="94" y="204" width="32" height="20" />
          <rect x="144" y="204" width="32" height="20" />
          <rect x="194" y="204" width="32" height="20" />
          <rect x="94" y="240" width="32" height="20" />
          <rect x="144" y="240" width="32" height="20" />
          <rect x="194" y="240" width="32" height="20" />
          <rect x="94" y="276" width="32" height="20" />
          <rect x="144" y="276" width="32" height="20" />
          <rect x="194" y="276" width="32" height="20" />
          <rect x="94" y="312" width="32" height="20" />
          <rect x="144" y="312" width="32" height="20" />
          <rect x="194" y="312" width="32" height="20" />
        </g>
        <rect x="138" y="352" width="46" height="38" fill="#F5EEE7" opacity="0.9" />
      </g>

      {/* apartment block B — gable mid-left */}
      <g>
        <path d="M284 392 L360 258 L436 392 Z" fill="#5F0001" />
        <rect x="294" y="306" width="132" height="84" fill="#770101" />
        <rect x="312" y="322" width="30" height="24" fill="#F5EEE7" opacity="0.85" />
        <rect x="378" y="322" width="30" height="24" fill="#F5EEE7" opacity="0.85" />
        <rect x="344" y="344" width="32" height="46" fill="#F5EEE7" opacity="0.9" />
      </g>

      {/* small house 1 — center */}
      <g>
        <path d="M556 332 L625 284 L694 332 Z" fill="#5F0001" />
        <rect x="566" y="332" width="118" height="58" fill="#770101" />
        <rect x="580" y="344" width="24" height="20" fill="#F5EEE7" opacity="0.8" />
        <rect x="650" y="344" width="24" height="20" fill="#F5EEE7" opacity="0.8" />
        <rect x="614" y="360" width="26" height="30" fill="#F5EEE7" opacity="0.9" />
      </g>

      {/* small house 2 — center right */}
      <g>
        <path d="M714 338 L774 298 L834 338 Z" fill="#5F0001" />
        <rect x="722" y="338" width="104" height="52" fill="#770101" />
        <rect x="736" y="348" width="22" height="18" fill="#F5EEE7" opacity="0.8" />
        <rect x="788" y="348" width="22" height="18" fill="#F5EEE7" opacity="0.8" />
        <rect x="762" y="362" width="24" height="28" fill="#F5EEE7" opacity="0.9" />
      </g>

      {/* apartment block C — right, with penthouse + antenna */}
      <g>
        <line x1="1220" y1="88" x2="1220" y2="112" stroke="#770101" strokeWidth="3" />
        <rect x="1140" y="136" width="160" height="14" fill="#5F0001" />
        <rect x="1170" y="112" width="100" height="26" fill="#770101" />
        <rect x="1150" y="150" width="140" height="240" fill="#770101" />
        <g fill="#F5EEE7" opacity="0.85">
          <rect x="1174" y="172" width="28" height="20" />
          <rect x="1222" y="172" width="28" height="20" />
          <rect x="1270" y="172" width="28" height="20" />
          <rect x="1174" y="208" width="28" height="20" />
          <rect x="1222" y="208" width="28" height="20" />
          <rect x="1270" y="208" width="28" height="20" />
          <rect x="1174" y="244" width="28" height="20" />
          <rect x="1222" y="244" width="28" height="20" />
          <rect x="1270" y="244" width="28" height="20" />
          <rect x="1174" y="280" width="28" height="20" />
          <rect x="1222" y="280" width="28" height="20" />
          <rect x="1270" y="280" width="28" height="20" />
          <rect x="1174" y="316" width="28" height="20" />
          <rect x="1222" y="316" width="28" height="20" />
          <rect x="1270" y="316" width="28" height="20" />
        </g>
        <rect x="1206" y="352" width="34" height="38" fill="#F5EEE7" opacity="0.9" />
      </g>

      {/* front bushes */}
      <g fill="#9F7070" opacity="0.55">
        <ellipse cx="320" cy="394" rx="30" ry="10" />
        <ellipse cx="520" cy="396" rx="26" ry="9" />
        <ellipse cx="760" cy="395" rx="30" ry="10" />
        <ellipse cx="980" cy="396" rx="24" ry="9" />
        <ellipse cx="1200" cy="394" rx="28" ry="10" />
        <ellipse cx="1380" cy="396" rx="30" ry="10" />
      </g>
    </svg>
  );
}
