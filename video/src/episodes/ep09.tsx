import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Bubble, Person, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep09.words.json';

// Episode 9: fals polițist + fals bancher, „fond de rezervă”, bani depuși la bancomate crypto (caz Botoșani, comunicat Poliția Română 24 dec. 2026)

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const CallScreen: React.FC<{who: string; icon: string; color: string}> = ({who, icon, color}) => {
  const f = useCurrentFrame();
  const ring = 1 + 0.07 * Math.sin(f / 3);
  return (
    <Phone w={340}>
      <div style={{position: 'absolute', inset: 0, background: '#23303f'}} />
      <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', ...txt(24, '#b9c4d0', 500)}}>Apel primit</div>
      <div style={{position: 'absolute', top: 130, left: 85, width: 140, height: 140, borderRadius: 70, background: color, border: `5px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 76, transform: `scale(${ring})`}}>{icon}</div>
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', ...txt(38, '#fff')}}>{who}</div>
      <div style={{position: 'absolute', top: 352, width: '100%', textAlign: 'center', ...txt(22, '#8fa0b3', 500)}}>număr necunoscut</div>
      <div style={{position: 'absolute', bottom: 46, width: '100%', display: 'flex', justifyContent: 'center', gap: 60}}>
        {[RED, TEAL].map((c) => <div key={c} style={{width: 80, height: 80, borderRadius: 40, background: c, border: `4px solid ${INK}`}} />)}
      </div>
    </Phone>
  );
};

const SceneHook: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 350, top: 210}}><div style={{transform: 'scale(.82)', transformOrigin: 'top left'}}><CallScreen who="„Poliția”" icon="👮" color={TEAL} /></div></SlideUp>
    <SlideUp delay={36} style={{left: 680, top: 330}}><div style={{transform: 'scale(.82)', transformOrigin: 'top left'}}><CallScreen who="„Banca”" icon="🏦" color={ORANGE} /></div></SlideUp>
  </AbsoluteFill>
);

const SceneHangUp: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 560, top: 300}}><div style={{width: 260, height: 260, borderRadius: 130, background: RED, border: `8px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 140}}>📵</div></Pop>
    <Pop delay={8} style={{left: 400, top: 640}}><div style={{transform: 'rotate(-5deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '14px 34px', ...txt(84, '#fff'), whiteSpace: 'nowrap'}}>ÎNCHIDE!</div></Pop>
  </AbsoluteFill>
);

const SceneCase: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// CAZ REAL · BOTOȘANI</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 300}}>
      <div style={{...card, width: 660, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50}}>
        <Person c={TEAL} s={2.6} />
        <div style={{fontSize: 170}}>💰</div>
      </div>
    </SlideUp>
    <Pop delay={40} style={{left: 360, top: 700}}><Label bg={RED} size={38}>„ECONOMII ÎN PERICOL!”</Label></Pop>
  </AbsoluteFill>
);

const SceneSecret: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// MESAJ DE LA „BANCĂ”</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 300, width: 640}}>
      <Bubble><div style={txt(40)}>Mutați banii într-un „fond de rezervă”.</div></Bubble>
    </SlideUp>
    <SlideUp delay={60} style={{left: 420, top: 560, width: 570}}>
      <Bubble><div style={txt(40)}>Nu spuneți nimănui! 🤫</div></Bubble>
    </SlideUp>
    <Pop delay={90} style={{left: 380, top: 780}}><Label bg={RED} size={38}>SECRET = ȚEAPĂ</Label></Pop>
  </AbsoluteFill>
);

const CryptoATM: React.FC = () => (
  <div style={{width: 300, height: 460, borderRadius: 26, background: '#2b3a55', border: `6px solid ${INK}`, boxSizing: 'border-box', position: 'relative'}}>
    <div style={{position: 'absolute', top: 26, left: 26, right: 26, height: 150, borderRadius: 14, background: '#0f1a2b', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(84, '#f2c94c')}}>₿</div>
    <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 26, color: '#bdbdc7', letterSpacing: 2}}>CRYPTO ATM</div>
    <div style={{position: 'absolute', top: 270, left: 60, right: 60, height: 22, borderRadius: 11, background: INK}} />
    <div style={{position: 'absolute', bottom: 30, left: 40, right: 40, height: 90, borderRadius: 14, background: '#3d4f70', border: `4px solid ${INK}`}} />
  </div>
);

const SceneATM: React.FC = () => {
  const f = useCurrentFrame();
  const bills = [0, 1, 2, 3];
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 660, top: 230}}><CryptoATM /></SlideUp>
      {bills.map((b) => {
        const p = interpolate(f, [10 + b * 12, 40 + b * 12], [0, 1], clamp);
        return <div key={b} style={{position: 'absolute', left: 380 + p * 330, top: 330 + b * 40 - p * 20, fontSize: 90, opacity: p > 0 && p < 1 ? 1 : 0}}>💵</div>;
      })}
      <Pop delay={30} style={{left: 360, top: 760}}><div style={{background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '12px 30px', ...txt(78, '#fff'), whiteSpace: 'nowrap'}}>181.000 LEI</div></Pop>
    </AbsoluteFill>
  );
};

const ScenePolice: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// POLIȚIA + FBI</Tag></Pop>
    <Pop delay={6} style={{left: 520, top: 290}}>
      <svg width={300} height={350} viewBox="0 0 170 200"><path d="M85 8 L160 36 V100 Q160 162 85 192 Q10 162 10 100 V36 Z" fill={TEAL} stroke={INK} strokeWidth="8" strokeLinejoin="round" /><rect x="55" y="92" width="60" height="50" rx="8" fill="#fff" stroke={INK} strokeWidth="6" /><path d="M66 92 V76 Q85 52 104 76 V92" fill="none" stroke="#fff" strokeWidth="9" /></svg>
    </Pop>
    <Pop delay={36} style={{left: 360, top: 690}}><Label bg={TEAL} size={38}>BANI BLOCAȚI</Label></Pop>
    <Pop delay={70} style={{left: 360, top: 790}}><Label bg={ORANGE} size={38}>DUPĂ 9 LUNI</Label></Pop>
  </AbsoluteFill>
);

const Rule: React.FC<{t: string}> = ({t}) => (
  <div style={{...card, width: 660, height: 150, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 26}}>
    <Check ok={false} size={90} />
    <div style={txt(40)}>{t}</div>
  </div>
);

const SceneRule: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// REȚINE</Tag></Pop>
    <SlideUp delay={14} style={{left: 350, top: 300}}><Rule t="Poliția nu-ți cere bani" /></SlideUp>
    <SlideUp delay={30} style={{left: 350, top: 480}}><Rule t="Banca nu-ți mută banii" /></SlideUp>
    <SlideUp delay={46} style={{left: 350, top: 660}}><Rule t="Fără „cont sigur”" /></SlideUp>
  </AbsoluteFill>
);

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]; label?: string; ld?: number; lc?: string}> = ({tag, steps, label, ld = 0, lc = TEAL}) => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 340, top: 310 + i * 165}}>
        <div style={{...card, width: 670, height: 138, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(38)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
    {label && <Pop delay={ld} style={{left: 350, top: 310 + steps.length * 165 + 20}}><Label bg={lc} size={34}>{label}</Label></Pop>}
  </AbsoluteFill>
);

const SceneFix: React.FC = () => <Steps tag="// CE FACI" label="1911 = DNSC" ld={150} steps={[{d: 4, t: 'Închizi telefonul', c: RED}, {d: 30, t: 'Suni tu la bancă', c: ORANGE}, {d: 60, t: 'Nr. de pe card 💳', c: ORANGE}, {d: 120, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 450, top: 320}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 18}}><Person c={ORANGE} s={2.2} /><Person c={TEAL} s={2.2} /><div style={{fontSize: 130, lineHeight: 1.2}}>📲</div></div></Pop>
    <Pop delay={12} style={{left: 420, top: 620}}><Label bg={ORANGE} size={38}>TRIMITE-LE CLIPUL</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Te', C: SceneHook, pose: 'think'},
  {at: 'Închide', C: SceneHangUp, pose: 'stop'},
  {at: 'femeie', C: SceneCase, pose: 'point'},
  {at: 'cerut', C: SceneSecret, pose: 'stop'},
  {at: 'depus', C: SceneATM, pose: 'stop'},
  {at: 'Poliția', C: ScenePolice, pose: 'think'},
  {at: 'Reține', C: SceneRule, pose: 'point'},
  {at: 'Închizi', C: SceneFix, pose: 'point'},
  {at: 'trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep09',
  ep: '// SECURITATE ONLINE · EP. 09',
  audio: 'ep09.wav',
  W: words,
  next: 'Urmărește pentru episodul 10',
  hook: 'Te sună „poliția”, apoi „banca”?',
  KEY: ['„polițist”,', 'bancă”?', 'Închide', '„fond', 'rezervă”', 'nimănui.', '181.000', 'FBI,', 'niciodată', 'card.', '1911.', 'părinților!'],
};
