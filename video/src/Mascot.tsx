import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';

// Original PrimafiSoft mascot: "Tehnicianul" — hoodie, headset, laptop.
export const Mascot: React.FC<{pose?: 'idle' | 'point' | 'stop' | 'think'; scale?: number}> = ({pose = 'idle', scale = 1}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 9) * 4;
  const blink = f % 96 > 92 ? 0.15 : 1;
  const ink = '#14141a';
  const skin = '#f2c9a5';
  const hoodie = '#1fa39a';
  const hoodieDark = '#178078';
  // right arm rotation by pose
  const armR = pose === 'point' ? -70 : pose === 'stop' ? -150 : pose === 'think' ? -125 : 8;
  const armWave = pose === 'stop' ? Math.sin(f / 4) * 4 : 0;
  return (
    <svg width={300 * scale} height={620 * scale} viewBox="0 0 300 620" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${bob})`}>
        {/* legs */}
        <rect x="104" y="400" width="38" height="160" rx="12" fill="#2b3a55" stroke={ink} strokeWidth="5" />
        <rect x="158" y="400" width="38" height="160" rx="12" fill="#2b3a55" stroke={ink} strokeWidth="5" />
        {/* shoes */}
        <path d="M92 552 h56 q10 0 10 14 v8 h-72 v-8 q0-14 6-14z" fill="#f4f4f4" stroke={ink} strokeWidth="5" />
        <path d="M152 552 h56 q10 0 10 14 v8 h-72 v-8 q0-14 6-14z" fill="#f4f4f4" stroke={ink} strokeWidth="5" />
        <rect x="88" y="568" width="74" height="10" rx="4" fill="#e8743b" />
        <rect x="146" y="568" width="74" height="10" rx="4" fill="#e8743b" />
        {/* left arm (holding laptop) */}
        <rect x="58" y="232" width="40" height="150" rx="18" fill={hoodie} stroke={ink} strokeWidth="5" transform="rotate(10 78 240)" />
        <rect x="28" y="330" width="82" height="58" rx="8" fill="#b9c0cc" stroke={ink} strokeWidth="5" transform="rotate(-8 69 359)" />
        <circle cx="68" cy="358" r="9" fill="#e8743b" />
        {/* body / hoodie */}
        <path d="M88 220 q62 -30 124 0 l14 190 h-152z" fill={hoodie} stroke={ink} strokeWidth="5" />
        <path d="M120 300 h60 v46 h-60z" fill={hoodieDark} stroke={ink} strokeWidth="4" rx="6" />
        <text x="150" y="282" textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize="34" fill="#fff">P</text>
        <path d="M134 222 l8 50 M166 222 l-8 50" stroke="#f4f4f4" strokeWidth="5" strokeLinecap="round" />
        {/* right arm */}
        <g transform={`rotate(${armR + armWave} 214 236)`}>
          <rect x="196" y="230" width="38" height="150" rx="18" fill={hoodie} stroke={ink} strokeWidth="5" />
          <circle cx="215" cy="386" r="20" fill={skin} stroke={ink} strokeWidth="5" />
          {pose === 'point' && <rect x="209" y="396" width="12" height="30" rx="6" fill={skin} stroke={ink} strokeWidth="4" />}
        </g>
        {/* neck + head */}
        <rect x="132" y="186" width="36" height="34" fill={skin} stroke={ink} strokeWidth="5" />
        <ellipse cx="150" cy="128" rx="70" ry="76" fill={skin} stroke={ink} strokeWidth="5" />
        {/* hair */}
        <path d="M80 118 q-4 -80 74 -82 q70 2 68 78 q-20 -36 -70 -38 q-46 2 -72 42z" fill="#4a3426" stroke={ink} strokeWidth="5" strokeLinejoin="round" />
        {/* headset */}
        <path d="M78 128 q0 -96 72 -96 q72 0 72 96" fill="none" stroke={ink} strokeWidth="9" />
        <rect x="64" y="110" width="26" height="46" rx="10" fill="#e8743b" stroke={ink} strokeWidth="5" />
        <rect x="210" y="110" width="26" height="46" rx="10" fill="#e8743b" stroke={ink} strokeWidth="5" />
        <path d="M84 152 q12 44 48 46" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        <circle cx="136" cy="198" r="7" fill={ink} />
        {/* glasses + eyes */}
        <g transform={`translate(0 ${pose === 'think' ? -4 : 0})`}>
          <circle cx="124" cy="132" r="19" fill="#fff" stroke={ink} strokeWidth="5" />
          <circle cx="176" cy="132" r="19" fill="#fff" stroke={ink} strokeWidth="5" />
          <path d="M143 132 h14" stroke={ink} strokeWidth="5" />
          <ellipse cx="126" cy="134" rx="6" ry={7 * blink} fill={ink} />
          <ellipse cx="178" cy="134" rx="6" ry={7 * blink} fill={ink} />
        </g>
        {/* mouth */}
        {pose === 'stop' ? (
          <ellipse cx="150" cy="172" rx="10" ry="8" fill="#7a2b23" stroke={ink} strokeWidth="4" />
        ) : (
          <path d={`M134 168 q16 ${pose === 'think' ? 4 : 14} 32 0`} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
        )}
      </g>
      <ellipse cx="150" cy="590" rx="100" ry="12" fill="#000" opacity={interpolate(Math.sin(f / 9), [-1, 1], [0.35, 0.25])} />
    </svg>
  );
};
