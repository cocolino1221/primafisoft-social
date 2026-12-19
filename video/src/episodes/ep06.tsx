import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Bubble, Hacker, Person, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep06.words.json';

// Episode 6: breșă la firma care verifica identitatea clienților Booking.com (anunț 16-18 dec. 2026)

const BLUE = '#3b6cf6';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

// Act de identitate generic, desenat de noi
const IdCard: React.FC<{w?: number}> = ({w = 520}) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 520 333">
    <rect x="5" y="5" width="510" height="323" rx="28" fill="#fff" stroke={INK} strokeWidth="9" />
    <path d="M9 78 V33 a24 24 0 0 1 24 -24 H487 a24 24 0 0 1 24 24 V78 Z" fill={BLUE} />
    <text x="34" y="58" fontFamily="Inter" fontWeight={800} fontSize="34" fill="#fff">ACT DE IDENTITATE</text>
    <rect x="34" y="106" width="140" height="180" rx="14" fill="#dfe7fb" stroke={INK} strokeWidth="6" />
    <circle cx="104" cy="172" r="34" fill="#f2c9a5" stroke={INK} strokeWidth="6" />
    <path d="M50 283 q0 -62 54 -62 q54 0 54 62 z" fill={ORANGE} stroke={INK} strokeWidth="6" />
    {[[206, 116, 260], [206, 162, 200], [206, 208, 230], [206, 254, 150]].map(([x, y, l], i) => <rect key={i} x={x} y={y} width={l} height="22" rx="11" fill="#c5cad6" />)}
  </svg>
);

const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [14, 40], [0, -24], clamp);
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 400, top: 260}}><div style={{transform: `translateY(${up}px) rotate(-4deg)`}}><IdCard w={560} /></div></SlideUp>
      <Pop delay={22} style={{left: 480, top: 660}}><Label bg={BLUE} size={40}>TRIMIS ONLINE ✓</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneAlert: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 400, top: 236, transform: 'rotate(-4deg)'}}><IdCard w={560} /></div>
    <Pop delay={2} style={{left: 390, top: 380}}><div style={{transform: 'rotate(-7deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '14px 34px', ...txt(92, '#fff'), whiteSpace: 'nowrap'}}>ATENȚIE!</div></Pop>
  </AbsoluteFill>
);

const Box: React.FC<{icon: string; t: string; sub: string; c: string}> = ({icon, t, sub, c}) => (
  <div style={{...card, width: 660, height: 180, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 28}}>
    <div style={{width: 112, height: 112, flexShrink: 0, boxSizing: 'border-box', borderRadius: 26, background: c, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>{icon}</div>
    <div><div style={txt(42)}>{t}</div><div style={{...txt(32, '#55555f', 500), marginTop: 6}}>{sub}</div></div>
  </div>
);

const SceneBreach: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 210}}><Tag>// BREȘĂ DE DATE</Tag></Pop>
    <SlideUp delay={4} style={{left: 340, top: 290}}><Box icon="🧳" t="Booking" sub="Spune că sistemele proprii nu sunt afectate" c="#8fb7ff" /></SlideUp>
    <Pop delay={30} style={{left: 640, top: 478}}><div style={{...txt(62, '#bdbdc7')}}>↓</div></Pop>
    <SlideUp delay={34} style={{left: 340, top: 565}}><Box icon="🪪" t="Firma de verificare" sub="Aici a fost breșa" c={RED} /></SlideUp>
  </AbsoluteFill>
);

const SceneData: React.FC = () => {
  const f = useCurrentFrame();
  const scan = interpolate(f % 60, [0, 60], [0, 300]);
  return (
    <AbsoluteFill>
      <Pop style={{left: 340, top: 210}}><Tag>// CE AR FI PUTUT VEDEA</Tag></Pop>
      <SlideUp delay={4} style={{left: 340, top: 290}}>
        <div style={{position: 'relative'}}><IdCard w={480} /><div style={{position: 'absolute', left: 8, right: 8, top: scan, height: 7, background: RED, boxShadow: `0 0 24px ${RED}`}} /></div>
      </SlideUp>
      <Pop delay={16} style={{left: 835, top: 330}}><Hacker s={0.75} /></Pop>
      <Pop delay={40} style={{left: 350, top: 635}}><Label bg={RED} size={36}>ACTE DE IDENTITATE</Label></Pop>
      <Pop delay={66} style={{left: 350, top: 725}}><Label bg={ORANGE} size={36}>POZE DE VERIFICARE</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneScam: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 290}}><Hacker s={1.25} /></Pop>
    <SlideUp delay={14} style={{left: 640, top: 270}}><div style={{width: 360}}><Bubble><div style={txt(36)}>„Bună ziua! Vă știm numele…”</div></Bubble></div></SlideUp>
    <SlideUp delay={40} style={{left: 640, top: 460}}><div style={{width: 360}}><Bubble><div style={txt(36)}>„…și actul de identitate.”</div></Bubble></div></SlideUp>
    <Pop delay={56} style={{left: 440, top: 710}}><Label bg={RED} size={36}>PARE ADEVĂRAT</Label></Pop>
  </AbsoluteFill>
);

const MsgPhone: React.FC = () => (
  <Phone w={370}>
    <div style={{position: 'absolute', top: 72, width: '100%', textAlign: 'center', ...txt(26, '#6b6b76', 700)}}>Mesaj nou</div>
    <div style={{position: 'absolute', top: 126, left: 18, right: 18}}>
      <Bubble><div style={txt(31)}>Rezervarea ta se anulează!</div><div style={{...txt(28, INK, 500), marginTop: 12}}>Confirmă cardul în 2 ore:</div><div style={{...txt(27, BLUE, 700), marginTop: 12, textDecoration: 'underline'}}>link-fals.exemplu</div></Bubble>
    </div>
  </Phone>
);

const SceneMsg: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 500, top: 200}}><MsgPhone /></SlideUp>
    <Pop delay={50} style={{left: 535, top: 640}}><Label bg={RED} size={40}>E CAPCANĂ</Label></Pop>
  </AbsoluteFill>
);

const SceneNoLink: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 500, top: 200}}><MsgPhone /></div>
    <Pop delay={2} style={{left: 585, top: 560}}><Check ok={false} size={200} /></Pop>
  </AbsoluteFill>
);

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]; label: string; ld: number; lc?: string; ls?: number}> = ({tag, steps, label, ld, lc = TEAL, ls = 34}) => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 340, top: 310 + i * 165}}>
        <div style={{...card, width: 660, height: 138, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(42)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
    <Pop delay={ld} style={{left: 350, top: 310 + steps.length * 165 + 20}}><Label bg={lc} size={ls}>{label}</Label></Pop>
  </AbsoluteFill>
);

const SceneApp: React.FC = () => <Steps tag="// VERIFICI TU" label="NU DIN MESAJ" ld={66} steps={[{d: 4, t: 'Deschizi aplicația', c: BLUE}, {d: 36, t: 'Cauți rezervarea acolo', c: TEAL}]} />;
const ScenePass: React.FC = () => <Steps tag="// ÎȚI APERI CONTUL" label="2FA = ÎNCĂ UN LACĂT" ld={64} steps={[{d: 4, t: 'Parolă nouă, unică', c: ORANGE}, {d: 28, t: 'Autentificare în doi pași', c: TEAL}]} />;

const SceneNoId: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 400, top: 270}}><IdCard w={540} /></SlideUp>
    <Pop delay={16} style={{left: 590, top: 350}}><Check ok={false} size={180} /></Pop>
    <Pop delay={30} style={{left: 435, top: 670}}><Label bg={RED} size={40}>NU PRIN MESAJE</Label></Pop>
  </AbsoluteFill>
);

const SceneHelp: React.FC = () => <Steps tag="// AI DAT CARDUL?" label="1911 = DNSC" ld={130} steps={[{d: 48, t: 'Suni la bancă', c: ORANGE}, {d: 94, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 430, top: 320}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}><Person c={ORANGE} s={2.1} /><Person c={TEAL} s={2.1} /><Person c="#8fb7ff" s={1.5} /><div style={{fontSize: 130, lineHeight: 1.2}}>🧳</div></div></Pop>
    <Pop delay={12} style={{left: 440, top: 620}}><Label bg={ORANGE} size={38}>TRIMITE-LE CLIPUL</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Țiai', C: SceneHook, pose: 'think'},
  {at: 'Atenție', C: SceneAlert, pose: 'stop'},
  {at: 'Booking', C: SceneBreach, pose: 'point'},
  {at: 'Persoane', C: SceneData, pose: 'think'},
  {at: 'Cu', C: SceneScam, pose: 'think'},
  {at: 'De', C: SceneMsg, pose: 'point'},
  {at: 'Nu', C: SceneNoLink, pose: 'stop'},
  {at: 'Deschizi', C: SceneApp, pose: 'point'},
  {at: 'Schimbi', C: ScenePass, pose: 'point'},
  {at: 'Nu', C: SceneNoId, pose: 'stop'},
  {at: 'Ai', C: SceneHelp, pose: 'point'},
  {at: 'Trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep06',
  ep: '// SECURITATE ONLINE · EP. 06',
  audio: 'ep06.wav',
  W: words,
  next: 'Urmărește pentru episodul 7',
  KEY: ['Booking?', 'mesaje!', 'breșă', 'identitate', 'cardul!', 'link.', 'tu', 'parola', 'buletinului', 'bancă', '1911.', 'sărbători!'],
};
