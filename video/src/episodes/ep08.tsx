import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Browser, Hacker, Person, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep08.words.json';

// Episode 8: skimmer ascuns pe site-uri reale la plată (QuickFetch: Barnes & Noble 21 dec., DigiCert 22 dec. 2026)

const BLUE = '#3b6cf6';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

// Card bancar generic, desenat de noi
const BankCard: React.FC<{c?: string; w?: number; label?: string}> = ({c = BLUE, w = 420, label}) => (
  <div style={{width: w, height: w * 0.63, borderRadius: 26, background: c, border: `5px solid ${INK}`, boxSizing: 'border-box', position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,.35)'}}>
    <div style={{position: 'absolute', left: 30, top: 34, width: 64, height: 48, borderRadius: 10, background: '#f2c94c', border: `3px solid ${INK}`}} />
    <div style={{position: 'absolute', left: 30, bottom: 34, fontFamily: MONO, fontSize: w * 0.065, color: '#fff', letterSpacing: 2, whiteSpace: 'nowrap'}}>•••• •••• •••• 4821</div>
    {label && <div style={{position: 'absolute', right: 24, top: 30, ...txt(w * 0.07, '#fff')}}>{label}</div>}
  </div>
);

const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const peek = interpolate(f, [30, 55], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 340, top: 230}}>
        <Browser url="🔒 magazin-real.ro" w={680}>
          <div style={txt(44)}>Coșul tău</div>
          <div style={{...txt(30, '#6b6b76', 500), marginTop: 10}}>1 cadou · gata de plată</div>
          <div style={{marginTop: 26, background: TEAL, borderRadius: 16, padding: '14px 0', textAlign: 'center', ...txt(32, '#fff')}}>PLĂTEȘTE</div>
        </Browser>
      </SlideUp>
      <div style={{position: 'absolute', left: 760, top: 660, opacity: peek, transform: `translateY(${(1 - peek) * 60}px)`}}><Hacker s={0.85} /></div>
      <Pop delay={12} style={{left: 360, top: 690}}><Label bg={TEAL} size={36}>SITE REAL ✓</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneReal: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 360, top: 220}}><Tag>// SITE-URI REALE, ATACATE</Tag></Pop>
    {['Barnes & Noble', 'DigiCert'].map((n, i) => (
      <SlideUp key={i} delay={6 + i * 14} style={{left: 360, top: 310 + i * 190}}>
        <div style={{...card, width: 640, height: 160, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{fontSize: 70}}>🛒</div>
          <div style={txt(46)}>{n}</div>
        </div>
      </SlideUp>
    ))}
    <Pop delay={60} style={{left: 380, top: 720}}><Label bg={RED} size={38}>COD ASCUNS LA PLATĂ</Label></Pop>
  </AbsoluteFill>
);

const SceneHidden: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(f / 5);
  const lines = ['<form id="plata">', '  <input card>', '  <input cvv>', '</form>'];
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 340, top: 260}}>
        <div style={{width: 680, background: '#0f0f14', borderRadius: 24, border: '4px solid #000', padding: '30px 34px', boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,.5)'}}>
          {lines.map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 34, color: '#9ad1ff', whiteSpace: 'pre', lineHeight: 1.6}}>{l}</div>)}
          <div style={{fontFamily: MONO, fontSize: 34, color: RED, whiteSpace: 'pre', lineHeight: 1.6, opacity: 0.4 + 0.6 * glow}}>{'<script> 🕵️ </script>'}</div>
        </div>
      </SlideUp>
      <Pop delay={18} style={{left: 450, top: 720}}><div style={{fontSize: 130}}>🙈</div></Pop>
      <Pop delay={26} style={{left: 620, top: 750}}><Label bg={RED} size={36}>NU SE VEDE</Label></Pop>
    </AbsoluteFill>
  );
};

const Field: React.FC<{l: string; v: string}> = ({l, v}) => (
  <div style={{marginBottom: 14}}>
    <div style={txt(20, '#6b6b76', 700)}>{l}</div>
    <div style={{background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '10px 14px', fontFamily: MONO, fontSize: 24, color: INK}}>{v}</div>
  </div>
);

const SceneSteal: React.FC = () => {
  const f = useCurrentFrame();
  const fly = (d: number) => interpolate(f, [d, d + 30], [0, 1], clamp);
  const items = ['💳', '🔢', '🏠'];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 340, top: 200, transform: 'scale(0.85)', transformOrigin: 'top left'}}>
        <Phone w={380}>
          <div style={{position: 'absolute', top: 70, left: 0, right: 0, background: TEAL, padding: '14px 0', textAlign: 'center', ...txt(28, '#fff')}}>Plată</div>
          <div style={{position: 'absolute', top: 150, left: 22, right: 22}}>
            <Field l="Număr card" v="5412 •••• 4821" />
            <Field l="Expiră / CVV" v="08/29  •••" />
            <Field l="Adresă" v="Str. Exemplu 1" />
          </div>
        </Phone>
      </div>
      <Pop delay={50} style={{left: 800, top: 300}}><Hacker s={0.8} /></Pop>
      {items.map((it, i) => {
        const p = fly(14 + i * 14);
        return <div key={i} style={{position: 'absolute', left: 560 + p * 260, top: 380 + i * 110 - p * (60 + i * 60), fontSize: 80, opacity: p > 0 && p < 1 ? 1 : p >= 1 ? 0 : 0}}>{it}</div>;
      })}
      <Pop delay={70} style={{left: 560, top: 900}}><Label bg={RED} size={38}>DATE COPIATE</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneHow: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 520, top: 300}}><div style={{fontSize: 260}}>🛡️</div></Pop>
    <Pop delay={10} style={{left: 400, top: 680}}><div style={txt(80, '#fff')}>Cum te aperi?</div></Pop>
  </AbsoluteFill>
);

const SceneCards: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 210}}><Tag>// LA CUMPĂRĂTURI ONLINE</Tag></Pop>
    <SlideUp delay={30} style={{left: 360, top: 290}}><BankCard c={TEAL} w={400} label="VIRTUAL" /></SlideUp>
    <Pop delay={44} style={{left: 790, top: 300}}><Check ok size={110} /></Pop>
    <SlideUp delay={90} style={{left: 360, top: 600}}><BankCard c={ORANGE} w={400} label="SEPARAT" /></SlideUp>
    <Pop delay={104} style={{left: 790, top: 610}}><Check ok size={110} /></Pop>
    <Pop delay={124} style={{left: 400, top: 890}}><Label bg={ORANGE} size={36}>CU BANI PUȚINI PE EL</Label></Pop>
  </AbsoluteFill>
);

const SceneNotify: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f > 30 && f < 50 ? Math.sin(f * 2) * 6 : 0;
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 520, top: 190}}>
        <Phone w={360}>
          <div style={{position: 'absolute', top: 90, left: 16, right: 16, transform: `translateX(${shake}px)`}}>
            <div style={{background: '#fff', border: `3px solid ${INK}`, borderRadius: 20, padding: '16px 18px', boxShadow: '0 8px 0 rgba(0,0,0,.12)'}}>
              <div style={txt(22, '#6b6b76', 700)}>🔔 BANCA TA · acum</div>
              <div style={{...txt(28), marginTop: 6}}>Plată nouă cu cardul</div>
              <div style={{...txt(24, '#6b6b76', 500), marginTop: 4}}>Tu ai făcut-o?</div>
            </div>
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={30} style={{left: 480, top: 930}}><Label bg={TEAL} size={36}>NOTIFICĂRI PORNITE</Label></Pop>
    </AbsoluteFill>
  );
};

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]; label?: string; ld?: number; lc?: string}> = ({tag, steps, label, ld = 0, lc = TEAL}) => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 340, top: 310 + i * 165}}>
        <div style={{...card, width: 660, height: 138, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(40)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
    {label && <Pop delay={ld} style={{left: 350, top: 310 + steps.length * 165 + 20}}><Label bg={lc} size={34}>{label}</Label></Pop>}
  </AbsoluteFill>
);

const SceneFix: React.FC = () => <Steps tag="// PLATĂ NECUNOSCUTĂ?" label="1911 = DNSC" ld={120} steps={[{d: 40, t: 'Blochezi cardul', c: RED}, {d: 62, t: 'Suni la bancă', c: ORANGE}, {d: 84, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 430, top: 320}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}><Person c={ORANGE} s={2.1} /><Person c={TEAL} s={2.1} /><div style={{fontSize: 130, lineHeight: 1.2}}>🎁</div></div></Pop>
    <Pop delay={12} style={{left: 440, top: 620}}><Label bg={ORANGE} size={38}>TRIMITE-LE CLIPUL</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Hoții', C: SceneHook, pose: 'think'},
  {at: 'Zilele', C: SceneReal, pose: 'point'},
  {at: 'Nul', C: SceneHidden, pose: 'stop'},
  {at: 'Stă', C: SceneSteal, pose: 'stop'},
  {at: 'Cum', C: SceneHow, pose: 'think'},
  {at: 'Plătești', C: SceneCards, pose: 'point'},
  {at: 'Pornești', C: SceneNotify, pose: 'point'},
  {at: 'Vezi', C: SceneFix, pose: 'point'},
  {at: 'Trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep08',
  ep: '// SECURITATE ONLINE · EP. 08',
  audio: 'ep08.wav',
  W: words,
  next: 'Urmărește pentru episodul 9',
  KEY: ['fals', 'reale', 'ascuns.', 'plată,', 'virtual', 'separat,', 'notificările', 'Blochezi', 'bancă', '1911.', 'online!'],
};
