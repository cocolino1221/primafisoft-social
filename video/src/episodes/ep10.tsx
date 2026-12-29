import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Bubble, Browser, Person, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep10.words.json';

// Episode 10: „ghost tapping” – SMS cu taxă mică de colet, site fals, codul băncii adaugă cardul în portofelul digital al hoțului
// (avertisment Google, preluat de Știrile ProTV și Newsweek România pe 27 dec. 2026 și de Profit.ro pe 28 dec. 2026)

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const Sms: React.FC<{from: string; children: React.ReactNode}> = ({from, children}) => (
  <div style={{background: '#fff', borderRadius: 22, border: `3px solid ${INK}`, padding: '16px 18px'}}>
    <div style={{...txt(20, '#6b7280', 700), marginBottom: 8}}>{from}</div>
    <div style={txt(27, INK, 600)}>{children}</div>
  </div>
);

const SceneSMS: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 420, top: 230}}>
      <Phone w={400}>
        <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', ...txt(24, '#6b7280', 600)}}>Mesaje</div>
        <div style={{position: 'absolute', top: 140, left: 22, right: 22}}>
          <Sms from="CURIER · acum">📦 Coletul tău e reținut. Plătește taxa de <b style={{color: RED}}>5 lei</b>: <span style={{color: '#2563eb', textDecoration: 'underline'}}>curier-taxa.top</span></Sms>
        </div>
      </Phone>
    </SlideUp>
    <Pop delay={50} style={{left: 400, top: 1020}}><div style={{transform: 'rotate(-5deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 30px', ...txt(76, '#fff'), whiteSpace: 'nowrap'}}>DOAR 5 LEI?</div></Pop>
  </AbsoluteFill>
);

const SceneGoogle: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 240}}><Tag>// AVERTISMENT GOOGLE</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 320}}>
      <div style={{...card, width: 660, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24}}>
        <div style={{fontSize: 150, lineHeight: 1}}>👻💳</div>
        <div style={{...txt(64), letterSpacing: -1}}>„GHOST TAPPING”</div>
      </div>
    </SlideUp>
    <Pop delay={20} style={{left: 380, top: 800}}><Label bg={RED} size={38}>ÎL FOLOSEȘTE ALTCINEVA</Label></Pop>
  </AbsoluteFill>
);

const Field: React.FC<{l: string; v: string; d: number}> = ({l, v, d}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [d, d + 25], [0, v.length], clamp));
  return (
    <div style={{marginBottom: 18}}>
      <div style={txt(24, '#6b7280', 700)}>{l}</div>
      <div style={{marginTop: 6, height: 62, borderRadius: 12, border: `3px solid ${INK}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontSize: 32, color: INK}}>{v.slice(0, n)}</div>
    </div>
  );
};

const SceneSite: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 230}}><Tag>// SITE FALS DE CURIERAT</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 300}}>
      <Browser url="curier-taxa.top" urlColor={RED} w={660}>
        <div style={{...txt(36), marginBottom: 20}}>Taxă livrare: 5,00 lei</div>
        <Field l="Număr card" v="4921 •••• •••• 7730" d={10} />
        <Field l="Expiră / CVV" v="08/29   •••" d={40} />
        <div style={{marginTop: 10, height: 74, borderRadius: 14, background: ORANGE, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(34, '#fff')}}>Plătește 5 lei</div>
      </Browser>
    </SlideUp>
  </AbsoluteFill>
);

const SceneCode: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 230}}><Tag>// SMS DE LA BANCĂ</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 310, width: 660}}>
      <Bubble>
        <div style={{...txt(24, '#6b7280', 700), marginBottom: 10}}>BANCA TA</div>
        <div style={txt(38, INK, 700)}>Codul <b>482913</b> confirmă <span style={{background: 'rgba(229,72,77,.22)', borderBottom: `5px solid ${RED}`}}>adăugarea cardului într-un portofel digital</span>.</div>
      </Bubble>
    </SlideUp>
    <Pop delay={70} style={{left: 370, top: 720}}><Label bg={RED} size={44}>NU E PLATA DE 5 LEI!</Label></Pop>
  </AbsoluteFill>
);

const MiniPhone: React.FC<{dark?: boolean; children?: React.ReactNode}> = ({dark, children}) => (
  <div style={{width: 220, height: 400, borderRadius: 36, background: INK, padding: 12, boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: '100%', borderRadius: 26, background: dark ? '#23303f' : '#eef0f3', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>{children}</div>
  </div>
);

const CardIcon: React.FC = () => (
  <div style={{width: 150, height: 96, borderRadius: 14, background: TEAL, border: `5px solid ${INK}`, boxSizing: 'border-box', position: 'relative'}}>
    <div style={{position: 'absolute', top: 22, left: 16, width: 34, height: 26, borderRadius: 5, background: '#f2c94c', border: `3px solid ${INK}`}} />
  </div>
);

const SceneTransfer: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [12, 45], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 360, top: 300}}><MiniPhone /></SlideUp>
      <SlideUp delay={6} style={{left: 790, top: 300}}><MiniPhone dark><div style={{transform: 'scale(.6)'}}><Hacker /></div></MiniPhone></SlideUp>
      <div style={{position: 'absolute', left: 395 + p * 430, top: 450 - Math.sin(p * Math.PI) * 120}}><CardIcon /></div>
      <Pop style={{left: 375, top: 230}}><div style={txt(30, '#bdbdc7', 700)}>TU</div></Pop>
      <Pop delay={6} style={{left: 820, top: 230}}><div style={txt(30, '#bdbdc7', 700)}>HOȚUL</div></Pop>
      <Pop delay={45} style={{left: 360, top: 780}}><Label bg={RED} size={32}>CARDUL TĂU, ÎN TELEFONUL LUI</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneTap: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(f / 3);
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 380, top: 300}}>
        <div style={{...card, width: 290, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
          <Person c={TEAL} s={2} />
          <CardIcon />
        </div>
      </SlideUp>
      <SlideUp delay={10} style={{left: 710, top: 300}}>
        <div style={{...card, background: '#2b3a55', width: 300, height: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
          <div style={{transform: 'scale(.8)', height: 240}}><Hacker /></div>
          <div style={{fontSize: 90, transform: `scale(${pulse})`}}>📲</div>
        </div>
      </SlideUp>
      <Pop delay={20} style={{left: 400, top: 760}}><Label bg={TEAL} size={36}>CARDUL E LA TINE</Label></Pop>
      <Pop delay={32} style={{left: 700, top: 840}}><Label bg={RED} size={36}>EL PLĂTEȘTE</Label></Pop>
    </AbsoluteFill>
  );
};

const Rule: React.FC<{t: string; ok: boolean}> = ({t, ok}) => (
  <div style={{...card, width: 670, height: 150, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 26}}>
    <Check ok={ok} size={86} />
    <div style={txt(38)}>{t}</div>
  </div>
);

const SceneRead: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 345, top: 220}}><Tag>// REȚINE</Tag></Pop>
    <SlideUp delay={6} style={{left: 345, top: 300}}><Rule ok t="Citește tot SMS-ul de la bancă" /></SlideUp>
    <SlideUp delay={30} style={{left: 345, top: 475}}><Rule ok={false} t="„Portofel digital”? Nu confirma!" /></SlideUp>
    <SlideUp delay={55} style={{left: 345, top: 650}}><Rule ok={false} t="Nu plăti din linkuri din SMS" /></SlideUp>
  </AbsoluteFill>
);

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]}> = ({tag, steps}) => (
  <AbsoluteFill>
    <Pop style={{left: 345, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 345, top: 310 + i * 170}}>
        <div style={{...card, width: 670, height: 140, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(40)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
  </AbsoluteFill>
);

const SceneFix: React.FC = () => <Steps tag="// AI PĂȚIT-O?" steps={[{d: 4, t: 'Blochezi cardul 🔒', c: RED}, {d: 34, t: 'Suni la bancă 📞', c: ORANGE}, {d: 64, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneFollow: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pop style={{left: 520, top: 300}}><div style={{fontSize: 220, transform: `rotate(${8 * Math.sin(f / 4)}deg)`}}>🔔</div></Pop>
      <Pop delay={10} style={{left: 400, top: 660}}><div style={{background: ORANGE, border: `6px solid ${INK}`, borderRadius: 22, padding: '14px 34px', ...txt(72, '#fff'), whiteSpace: 'nowrap'}}>DĂ FOLLOW</div></Pop>
      <Pop delay={22} style={{left: 400, top: 830}}><Label bg={TEAL} size={36}>INFORMAȚII UTILE ZILNIC</Label></Pop>
    </AbsoluteFill>
  );
};

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ai', C: SceneSMS, pose: 'think'},
  {at: 'Google', C: SceneGoogle, pose: 'stop'},
  {at: 'Pui', C: SceneSite, pose: 'point'},
  {at: 'apoi', C: SceneCode, pose: 'stop'},
  {at: 'adaugă', C: SceneTransfer, pose: 'stop'},
  {at: 'Tu', C: SceneTap, pose: 'think'},
  {at: 'Citește', C: SceneRead, pose: 'point'},
  {at: 'Blochează', C: SceneFix, pose: 'point'},
  {at: 'Dă', C: SceneFollow, pose: 'idle'},
]);

export const META = {
  id: 'Ep10',
  ep: '// SECURITATE ONLINE · EP. 10',
  audio: 'ep10.wav',
  W: words,
  next: 'Urmărește pentru episodul 11',
  hook: 'Ai primit SMS cu taxă de 5 lei?',
  KEY: ['SMS', 'lei?', 'card!', 'fals', 'cod.', 'hoțului.', 'plătește.', 'tot', 'confirmi.', 'Blochează', '1911.', 'follow,'],
};
