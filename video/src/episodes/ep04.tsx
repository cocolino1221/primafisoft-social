import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Bubble, Browser, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep04.words.json';

// Episode 4: SMS-uri false în numele ANRE care promit rambursări (avertizare ANRE, 14 dec. 2026)

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const Sms: React.FC = () => (
  <Bubble>
    <div style={{...txt(26), marginBottom: 8}}>„ANRE”</div>
    Aveți de primit bani înapoi la energie. Confirmați aici:
    <div style={{color: '#3b6cf6', textDecoration: 'underline', marginTop: 8}}>http://•••••••/ramburs</div>
  </Bubble>
);

const SmsPhone: React.FC<{delay?: number}> = ({delay = 0}) => (
  <Phone w={400}>
    <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', ...txt(24, '#777', 700)}}>Mesaje · exemplu</div>
    <Pop delay={delay} style={{left: 18, right: 18, top: 140}}><Sms /></Pop>
  </Phone>
);

const SceneSms: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 470, top: 220}}><SmsPhone delay={12} /></SlideUp>
    <Pop delay={50} style={{left: 525, top: 760}}><Label bg={TEAL} size={36}>BANI ÎNAPOI?</Label></Pop>
  </AbsoluteFill>
);

const SceneNo: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [14, 24], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 470, top: 220}}><SmsPhone delay={-60} /></div>
      <svg style={{position: 'absolute', left: 460, top: 350}} width={420} height={420} viewBox="0 0 420 420">
        <circle cx="210" cy="210" r="180" fill="none" stroke={RED} strokeWidth="34" strokeDasharray="1131" strokeDashoffset={1131 * (1 - interpolate(f, [2, 14], [0, 1], clamp))} />
        <path d="M83 83 L337 337" stroke={RED} strokeWidth="34" strokeDasharray="360" strokeDashoffset={360 * (1 - r)} />
      </svg>
      <Pop delay={20} style={{left: 500, top: 810}}><Label bg={RED} size={36}>NU APĂSA PE LINK</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneWarning: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// AVERTIZARE ANRE</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 310}}>
      <div style={{width: 280, background: CARD, borderRadius: 26, border: `5px solid ${INK}`, overflow: 'hidden', textAlign: 'center'}}>
        <div style={{background: RED, ...txt(34, '#fff'), padding: '12px 0', borderBottom: `5px solid ${INK}`}}>DECEMBRIE</div>
        <div style={{...txt(160), lineHeight: 1.1, padding: '10px 0 20px'}}>14</div>
      </div>
    </SlideUp>
    <Pop delay={34} style={{left: 680, top: 310}}>
      <div style={{width: 320, height: 268, background: '#2c4a7a', borderRadius: 26, border: `5px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
        <svg width={90} height={110} viewBox="0 0 90 110"><path d="M54 4 L12 62 H40 L32 106 L78 42 H48 Z" fill="#ffc83d" stroke={INK} strokeWidth="6" strokeLinejoin="round" /></svg>
        <div style={txt(54, '#fff')}>ANRE</div>
      </div>
    </Pop>
    <Pop delay={62} style={{left: 350, top: 650}}><Label bg={TEAL} size={30}>REGLEMENTEAZĂ ENERGIA</Label></Pop>
  </AbsoluteFill>
);

const SceneFake: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 360, top: 300}}><Hacker s={1.25} /></Pop>
    <SlideUp delay={18} style={{left: 640, top: 320}}>
      <div style={{width: 350}}><Bubble><div style={txt(40)}>„ANRE”</div><div style={{...txt(30, '#444', 700), marginTop: 10}}>Primiți bani înapoi!</div></Bubble></div>
    </SlideUp>
    <Pop delay={66} style={{left: 690, top: 560}}><div style={{transform: 'rotate(-8deg)', border: `8px solid ${RED}`, borderRadius: 16, padding: '4px 26px', ...txt(72, RED)}}>FALS</div></Pop>
    <Pop delay={30} style={{left: 360, top: 730}}><Label bg={RED} size={28}>ÎI FOLOSEȘTE DOAR NUMELE</Label></Pop>
  </AbsoluteFill>
);

const SceneSite: React.FC = () => {
  const f = useCurrentFrame();
  // "Iar datele tale" ~2.4s, "personale" ~3.6s, "bancare" ~4.6s, "escroci" ~6.2s după începutul scenei
  const fill = (d: number, s: string) => s.slice(0, Math.max(0, Math.floor((f - d) / 2)));
  const rows = [
    {t: 'Nume', v: fill(72, 'Maria P.')},
    {t: 'Telefon', v: fill(104, '07•• ••• •••')},
    {t: 'Număr card', v: fill(134, '•••• •••• ••••')},
  ];
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 340, top: 230}}>
        <Browser url="•••••••/ramburs" urlColor={RED} w={660}>
          <div style={txt(36)}>Primește banii înapoi</div>
          {rows.map((r) => (
            <div key={r.t} style={{display: 'flex', alignItems: 'center', marginTop: 16, height: 60, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '0 18px'}}>
              <div style={{...txt(26, '#777', 700), width: 180}}>{r.t}</div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK}}>{r.v}</div>
            </div>
          ))}
        </Browser>
      </SlideUp>
      <Pop delay={170} style={{left: 820, top: 640}}><Hacker s={0.85} /></Pop>
      <Pop delay={182} style={{left: 360, top: 720}}><Label bg={RED} size={32}>AJUNG LA ESCROCI</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneRule: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [58, 72], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 340, top: 220}}><Tag>// REGULA SIMPLĂ</Tag></Pop>
      <SlideUp delay={8} style={{left: 410, top: 310}}>
        <div style={{position: 'relative', width: 500, height: 300, borderRadius: 30, background: ORANGE, border: `6px solid ${INK}`, boxShadow: '0 30px 40px rgba(0,0,0,.45)'}}>
          <div style={{position: 'absolute', left: 36, top: 60, width: 80, height: 60, borderRadius: 12, background: '#ffd98a', border: `4px solid ${INK}`}} />
          <div style={{position: 'absolute', left: 36, top: 160, fontFamily: MONO, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', color: '#fff'}}>•••• •••• •••• ••••</div>
          <div style={{position: 'absolute', left: 150, top: 72, ...txt(30, '#fff', 700)}}>CARDUL TĂU</div>
          <svg style={{position: 'absolute', left: 0, top: 0}} width={488} height={288}><path d="M30 258 L458 30" stroke={RED} strokeWidth="26" strokeLinecap="round" strokeDasharray="490" strokeDashoffset={490 * (1 - s)} opacity={s > 0 ? 1 : 0} /></svg>
        </div>
      </SlideUp>
      <Pop delay={76} style={{left: 360, top: 680}}><Label bg={RED} size={30}>NU DAI CARDUL CA SĂ PRIMEȘTI</Label></Pop>
    </AbsoluteFill>
  );
};

const Way: React.FC<{icon: string; t: string; s: string}> = ({icon, t, s}) => (
  <div style={{width: 650, background: CARD, borderRadius: 26, border: `5px solid ${INK}`, padding: 26, display: 'flex', alignItems: 'center', gap: 24}}>
    <div style={{fontSize: 70}}>{icon}</div>
    <div style={{flex: 1}}><div style={txt(38)}>{t}</div><div style={{...txt(27, '#555', 500), marginTop: 4}}>{s}</div></div>
    <Check ok size={70} />
  </div>
);

const SceneBill: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// ÎNTREBĂRI DE FACTURĂ?</Tag></Pop>
    <SlideUp delay={60} style={{left: 340, top: 310}}><Way icon="📱" t="Aplicația oficială" s="a furnizorului tău" /></SlideUp>
    <SlideUp delay={130} style={{left: 340, top: 490}}><Way icon="📞" t="Îl suni" s="la numărul de pe factură" /></SlideUp>
    <Pop delay={30} style={{left: 360, top: 700}}><Label bg={TEAL} size={30}>VERIFICI TU, NU DIN SMS</Label></Pop>
  </AbsoluteFill>
);

const SceneHelp: React.FC = () => {
  const steps = [
    {d: 46, n: '1', t: 'Suni imediat la bancă', c: ORANGE},
    {d: 88, n: '2', t: 'Blochezi cardul', c: ORANGE},
    {d: 124, n: '3', t: 'Raportezi la 1911', c: TEAL},
  ];
  return (
    <AbsoluteFill>
      <Pop style={{left: 340, top: 220}}><Tag>// AI COMPLETAT DEJA?</Tag></Pop>
      {steps.map((s, i) => (
        <SlideUp key={s.n} delay={s.d} style={{left: 340, top: 310 + i * 150}}>
          <div style={{width: 650, height: 124, boxSizing: 'border-box', background: CARD, borderRadius: 26, border: `5px solid ${INK}`, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{width: 74, height: 74, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{s.n}</div>
            <div style={txt(40)}>{s.t}</div>
          </div>
        </SlideUp>
      ))}
      <Pop delay={150} style={{left: 360, top: 775}}><Label bg={TEAL} size={28}>1911 = DNSC</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 390, top: 320}}><div style={{fontSize: 230, lineHeight: 1.1, whiteSpace: 'nowrap'}}>👵👴</div></Pop>
    <Pop delay={14} style={{left: 440, top: 640}}><Label bg={ORANGE} size={36}>TRIMITE-L PĂRINȚILOR</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ai', C: SceneSms, pose: 'think'},
  {at: 'Nu', C: SceneNo, pose: 'stop'},
  {at: '14', C: SceneWarning, pose: 'point'},
  {at: 'cineva', C: SceneFake, pose: 'think'},
  {at: 'Mesajul', C: SceneSite, pose: 'stop'},
  {at: 'Regula', C: SceneRule, pose: 'point'},
  {at: 'Ai', C: SceneBill, pose: 'point'},
  {at: 'Ai', C: SceneHelp, pose: 'point'},
  {at: 'Trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep04',
  ep: '// SECURITATE ONLINE · EP. 04',
  audio: 'ep04.wav',
  W: words,
  next: 'Urmărește pentru episodul 5',
  KEY: ['ANRE,', 'înapoi?', 'link!', 'decembrie,', 'fals,', 'bancare,', 'escroci.', 'cardului', 'factură?', 'aplicația', 'bancă,', 'cardul', '1911.', 'părinților'],
};
