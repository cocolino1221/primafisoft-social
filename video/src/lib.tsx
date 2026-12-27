import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {Mascot} from './Mascot';

export const FPS = 30;
export const BG = '#17171c';
export const ORANGE = '#e8743b';
export const TEAL = '#1fa39a';
export const RED = '#e5484d';
export const INK = '#14141a';
export const CARD = '#f4f1ea';
export const MONO = '"DejaVu Sans Mono", monospace';

const fonts = `
@font-face{font-family:Inter;font-weight:500;src:url(${staticFile('inter-latin-500-normal.woff2')}) format('woff2');}
@font-face{font-family:Inter;font-weight:500;src:url(${staticFile('inter-latin-ext-500-normal.woff2')}) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}
@font-face{font-family:Inter;font-weight:700;src:url(${staticFile('inter-latin-700-normal.woff2')}) format('woff2');}
@font-face{font-family:Inter;font-weight:700;src:url(${staticFile('inter-latin-ext-700-normal.woff2')}) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}
@font-face{font-family:Inter;font-weight:800;src:url(${staticFile('inter-latin-800-normal.woff2')}) format('woff2');}
@font-face{font-family:Inter;font-weight:800;src:url(${staticFile('inter-latin-ext-800-normal.woff2')}) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;}
`;

export const s2f = (s: number) => Math.round(s * FPS);

export const usePop = (delay = 0) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping: 12, stiffness: 140}});
};
export const Pop: React.FC<{delay?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, style, children}) => {
  const p = usePop(delay);
  return <div style={{position: 'absolute', transform: `scale(${p})`, opacity: Math.min(1, p * 1.5), ...style}}>{children}</div>;
};
export const SlideUp: React.FC<{delay?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, style, children}) => {
  const p = usePop(delay);
  return <div style={{position: 'absolute', transform: `translateY(${(1 - p) * 80}px)`, opacity: Math.min(1, p * 1.4), ...style}}>{children}</div>;
};

// ---------- reusable drawings ----------
export const Phone: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 440, children}) => (
  <div style={{width: w, height: w * 1.9, background: INK, borderRadius: 60, padding: 16, boxShadow: '0 40px 80px rgba(0,0,0,.5)'}}>
    <div style={{width: '100%', height: '100%', background: '#eef0f3', borderRadius: 46, overflow: 'hidden', position: 'relative'}}>
      <div style={{position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', width: 130, height: 34, background: INK, borderRadius: 20}} />
      {children}
    </div>
  </div>
);

export const Bubble: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{background: '#fff', borderRadius: 28, padding: '22px 24px', fontFamily: 'Inter', fontSize: 25, lineHeight: 1.35, color: INK, border: `3px solid ${INK}`, boxShadow: '0 8px 0 rgba(0,0,0,.12)'}}>{children}</div>
);

export const Browser: React.FC<{url: string; urlColor?: string; w?: number; children?: React.ReactNode}> = ({url, urlColor = INK, w = 640, children}) => (
  <div style={{width: w, background: CARD, borderRadius: 24, border: `4px solid ${INK}`, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,.45)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: `4px solid ${INK}`, background: '#e6e1d6'}}>
      {[0, 1, 2].map((i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, border: `3px solid ${INK}`, background: i === 0 ? ORANGE : 'transparent'}} />)}
      <div style={{flex: 1, marginLeft: 10, background: '#fff', border: `3px solid ${INK}`, borderRadius: 20, padding: '6px 18px', fontFamily: MONO, fontSize: 24, color: urlColor}}>{url}</div>
    </div>
    <div style={{padding: 28}}>{children}</div>
  </div>
);

export const Label: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number}> = ({children, bg = ORANGE, color = '#fff', size = 30}) => (
  <div style={{background: bg, color, fontFamily: MONO, fontWeight: 700, fontSize: size, padding: '8px 18px', borderRadius: 10, border: `3px solid ${INK}`, whiteSpace: 'nowrap'}}>{children}</div>
);

export const Person: React.FC<{c?: string; s?: number}> = ({c = '#c9cbd1', s = 1}) => (
  <svg width={60 * s} height={110 * s} viewBox="0 0 60 110">
    <circle cx="30" cy="22" r="16" fill="#f2c9a5" stroke={INK} strokeWidth="4" />
    <path d="M14 18 q16 -20 32 0" fill="#3a2a20" />
    <rect x="12" y="40" width="36" height="44" rx="10" fill={c} stroke={INK} strokeWidth="4" />
    <rect x="16" y="82" width="11" height="24" fill="#2b2b33" />
    <rect x="33" y="82" width="11" height="24" fill="#2b2b33" />
  </svg>
);

export const Hacker: React.FC<{s?: number}> = ({s = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={220 * s} height={300 * s} viewBox="0 0 220 300">
      <path d="M20 300 q0 -120 90 -130 q90 10 90 130z" fill="#2a2a33" stroke="#000" strokeWidth="5" />
      <path d="M45 120 q0 -100 65 -100 q65 0 65 100 q0 60 -65 70 q-65 -10 -65 -70z" fill="#2a2a33" stroke="#000" strokeWidth="5" />
      <ellipse cx="110" cy="128" rx="44" ry="52" fill="#0b0b0f" />
      <circle cx="94" cy="122" r="6" fill={RED} opacity={0.6 + 0.4 * Math.sin(f / 5)} />
      <circle cx="126" cy="122" r="6" fill={RED} opacity={0.6 + 0.4 * Math.sin(f / 5)} />
    </svg>
  );
};

export const Check: React.FC<{ok: boolean; size?: number}> = ({ok, size = 90}) => (
  <div style={{width: size, height: size, borderRadius: size, background: ok ? TEAL : RED, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: size * 0.6}}>{ok ? '✓' : '✕'}</div>
);

// ---------- captions ----------
export type Wd = {w: string; s: number; e: number};
export type SceneDef = {from: number; to: number; C: React.FC; pose: 'idle' | 'point' | 'stop' | 'think'};
const makeChunks = (W: Wd[]): Wd[][] => {
  const out: Wd[][] = [];
  let cur: Wd[] = [];
  W.forEach((w, i) => {
    cur.push(w);
    const end = /[.?!:,]$/.test(w.w) || cur.length >= 4 || (W[i + 1] && W[i + 1].s - w.e > 0.45);
    if (end) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur);
  return out;
};

const Captions: React.FC<{W: Wd[]; KEY: Set<string>}> = ({W, KEY}) => {
  const chunks = React.useMemo(() => makeChunks(W), [W]);
  const f = useCurrentFrame();
  const t = f / FPS;
  const ch = chunks.find((c, i) => t >= c[0].s - 0.05 && (i === chunks.length - 1 || t < chunks[i + 1][0].s - 0.05));
  if (!ch) return null;
  return (
    <div style={{position: 'absolute', top: 1560, width: '100%', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0 20px', padding: '0 70px', fontFamily: 'Inter', fontWeight: 700, fontSize: 68, letterSpacing: -1}}>
      {ch.map((w, i) => {
        const active = t >= w.s - 0.03;
        const key = KEY.has(w.w);
        return (
          <span key={i} style={{position: 'relative', color: active ? '#fff' : '#5c5c66', padding: key && active ? '0 10px' : 0}}>
            {key && active && (
              <span style={{position: 'absolute', inset: '2px -2px -2px -2px', border: '4px solid #3b6cf6', background: 'rgba(59,108,246,.22)', borderRadius: 4}}>
                {[[-7, -7], [-7, 'r'], ['b', -7], ['b', 'r']].map((p, k) => (
                  <span key={k} style={{position: 'absolute', width: 12, height: 12, borderRadius: 6, background: '#3b6cf6', top: p[0] === 'b' ? undefined : -8, bottom: p[0] === 'b' ? -8 : undefined, left: p[1] === 'r' ? undefined : -8, right: p[1] === 'r' ? -8 : undefined}} />
                ))}
              </span>
            )}
            <span style={{position: 'relative'}}>{w.w}</span>
          </span>
        );
      })}
    </div>
  );
};

const MascotTrack: React.FC<{SCENES: SceneDef[]}> = ({SCENES}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sc = SCENES.find((s) => t >= s.from && t < s.to) || SCENES[SCENES.length - 1];
  const enter = spring({frame: f, fps: FPS, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', left: 20, top: 820, transform: `translateX(${(1 - enter) * -300}px)`}}>
      <Mascot pose={sc.pose} scale={1.0} />
    </div>
  );
};

// Hook card: the episode's question, big, from the very first frame (cover + first 1.3 s), then fades out.
const HookCard: React.FC<{hook: string; ep: string}> = ({hook, ep}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [s2f(1.3), s2f(1.7)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1480, background: BG, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', boxSizing: 'border-box'}}>
      <div style={{fontFamily: MONO, fontSize: 34, color: ORANGE, letterSpacing: 4, marginBottom: 40}}>{ep.replace('// ', '')}</div>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 96, lineHeight: 1.1, letterSpacing: -2, color: '#fff', textAlign: 'center'}}>{hook}</div>
    </div>
  );
};

export const Episode: React.FC<{SCENES: SceneDef[]; W: Wd[]; KEY: string[]; audio: string; ep: string; end: number; next?: string; hook?: string}> = ({SCENES, W, KEY, audio, ep, end, next = 'Urmărește pentru episodul 2', hook}) => {
  const f = useCurrentFrame();
  const keys = React.useMemo(() => new Set(KEY), [KEY]);
  const endFade = interpolate(f, [s2f(end), s2f(end + 0.8)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: BG}}>
      <style>{fonts}</style>
      <AbsoluteFill style={{background: 'radial-gradient(900px 700px at 60% 35%, rgba(255,255,255,.05), transparent 70%)'}} />
      <div style={{position: 'absolute', top: 120, left: 70, fontFamily: MONO, fontSize: 30, color: ORANGE, letterSpacing: 3}}>{ep}</div>
      {SCENES.map((s, i) => (
        <Sequence key={i} from={s2f(s.from)} durationInFrames={s2f(s.to) - s2f(s.from)}>
          <s.C />
        </Sequence>
      ))}
      <MascotTrack SCENES={SCENES} />
      {hook && <HookCard hook={hook} ep={ep} />}
      <Captions W={W} KEY={keys} />
      <div style={{position: 'absolute', bottom: 120, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 34, color: '#8a8a96', letterSpacing: 6}}>PRIMAFISOFT</div>
      <AbsoluteFill style={{background: BG, opacity: endFade, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 90, color: '#fff', letterSpacing: -2}}>PrimafiSoft</div>
        <div style={{fontFamily: 'Inter', fontWeight: 500, fontSize: 36, color: '#bdbdc7', marginTop: 18}}>Securitate și IT, pe înțelesul tuturor</div>
        <div style={{marginTop: 40}}><Label>{next}</Label></div>
        <div style={{marginTop: 70, background: ORANGE, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 58, padding: '22px 46px', borderRadius: 24, border: `5px solid ${INK}`, transform: `scale(${1 + 0.04 * Math.sin(f / 4)})`}}>👉 Dă follow @primafisoft</div>
        <div style={{fontFamily: 'Inter', fontWeight: 500, fontSize: 34, color: '#bdbdc7', marginTop: 26}}>Un sfat nou de securitate în fiecare zi</div>
      </AbsoluteFill>
      <Audio src={staticFile(audio)} />
    </AbsoluteFill>
  );
};

// Scene timing from the voice: each scene starts at its anchor word (first occurrence at/after previous anchor).
export const scenesFromAnchors = (W: Wd[], defs: {at: string; C: React.FC; pose: SceneDef['pose']}[], tail = 3): SceneDef[] => {
  let idx = 0;
  const starts = defs.map((d) => {
    const i = W.findIndex((w, k) => k >= idx && w.w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === d.at.toLowerCase());
    if (i < 0) throw new Error('anchor not found: ' + d.at);
    idx = i + 1;
    return Math.max(0, W[i].s - 0.15);
  });
  const end = W[W.length - 1].e + tail;
  return defs.map((d, i) => ({from: i === 0 ? 0 : starts[i], to: i < defs.length - 1 ? starts[i + 1] : end, C: d.C, pose: d.pose}));
};
