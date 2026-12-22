import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Hacker, Person, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep07.words.json';

// Episode 7: aplicații false în App Store, deghizate în asistentul Muse al Meta, fură sesiunea de Facebook (17-21 dec. 2026)

const BLUE = '#3b6cf6';
const PURPLE = '#8b5cf6';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

// Pictogramă generică de aplicație „asistent”, desenată de noi (nu logo real)
const AppIcon: React.FC<{s?: number; c?: string}> = ({s = 1, c = PURPLE}) => (
  <div style={{width: 150 * s, height: 150 * s, borderRadius: 38 * s, background: c, border: `${5 * s}px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84 * s}}>✨</div>
);

const SceneHook: React.FC = () => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 8) * 6;
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 520, top: 190}}>
        <Phone w={360}>
          <div style={{position: 'absolute', top: 130, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{transform: `translateY(${bob}px)`}}><AppIcon s={1.2} /></div>
            <div style={{...txt(40), marginTop: 22}}>Muse AI</div>
            <div style={{...txt(26, '#6b6b76', 500), marginTop: 8}}>Asistent inteligent</div>
            <div style={{marginTop: 34, background: BLUE, borderRadius: 30, padding: '12px 40px', ...txt(30, '#fff')}}>INSTALEAZĂ</div>
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={40} style={{left: 820, top: 160}}><div style={{...txt(150, ORANGE), transform: 'rotate(10deg)'}}>?</div></Pop>
    </AbsoluteFill>
  );
};

const StoreRow: React.FC<{name: string; c: string}> = ({name, c}) => (
  <div style={{...card, width: 620, height: 130, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 22}}>
    <AppIcon s={0.62} c={c} />
    <div style={{flex: 1}}><div style={txt(36)}>{name}</div><div style={{...txt(26, '#6b6b76', 500), marginTop: 4}}>★★★★★ · Gratuit</div></div>
  </div>
);

const SceneStore: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 360, top: 210}}><Tag>// MAGAZINUL DE APLICAȚII</Tag></Pop>
    {[{n: 'Muse Agent', c: PURPLE}, {n: 'Business Pilot AI', c: BLUE}, {n: 'Muse Helper', c: TEAL}].map((a, i) => (
      <SlideUp key={i} delay={4 + i * 10} style={{left: 360, top: 290 + i * 150}}><StoreRow name={a.n} c={a.c} /></SlideUp>
    ))}
    {[0, 1, 2].map((i) => (
      <Pop key={i} delay={60 + i * 8} style={{left: 830, top: 322 + i * 150}}><Label bg={RED} size={34}>FALS</Label></Pop>
    ))}
  </AbsoluteFill>
);

const LoginPhone: React.FC = () => (
  <Phone w={360}>
    <div style={{position: 'absolute', top: 70, left: 0, right: 0, background: BLUE, padding: '16px 0', textAlign: 'center', ...txt(30, '#fff')}}>Conectare</div>
    <div style={{position: 'absolute', top: 160, left: 22, right: 22, display: 'flex', flexDirection: 'column', gap: 18}}>
      <div style={{background: '#fff', border: `3px solid ${INK}`, borderRadius: 14, padding: '14px 16px', ...txt(24, '#6b6b76', 500)}}>email@exemplu.ro</div>
      <div style={{background: '#fff', border: `3px solid ${INK}`, borderRadius: 14, padding: '14px 16px', ...txt(24, '#6b6b76', 500)}}>••••••••</div>
      <div style={{background: BLUE, borderRadius: 14, padding: '14px 0', textAlign: 'center', ...txt(26, '#fff')}}>Intră în cont</div>
    </div>
    <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center', ...txt(22, '#6b6b76', 700)}}>deschisă ÎN aplicație</div>
  </Phone>
);

const SceneLogin: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 520, top: 190}}><LoginPhone /></SlideUp>
    <Pop delay={30} style={{left: 500, top: 900}}><Label bg={TEAL} size={36}>PAGINA E REALĂ ✓</Label></Pop>
  </AbsoluteFill>
);

const SceneSteal: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [16, 50], [0, 330], clamp);
  const y = interpolate(f, [16, 50], [0, -40], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 340, top: 240, transform: 'scale(0.72)', transformOrigin: 'top left'}}><LoginPhone /></div>
      <Pop delay={44} style={{left: 790, top: 300}}><Hacker s={0.9} /></Pop>
      <Pop delay={8} style={{left: 520 + x, top: 470 + y}}><div style={{fontSize: 100}}>🔑</div></Pop>
      <Pop delay={56} style={{left: 470, top: 790}}><Label bg={RED} size={38}>SESIUNE FURATĂ</Label></Pop>
    </AbsoluteFill>
  );
};

const Lock2FA: React.FC = () => (
  <div style={{...card, width: 360, height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontSize: 120}}>🔒</div>
    <div style={{...txt(40), marginTop: 6}}>Cod 2FA</div>
  </div>
);

const Scene2FA: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 500, top: 270}}><Lock2FA /></SlideUp>
    <Pop delay={24} style={{left: 760, top: 230}}><Check ok={false} size={150} /></Pop>
    <Pop delay={40} style={{left: 440, top: 640}}><Label bg={RED} size={36}>NU MAI AJUTĂ AICI</Label></Pop>
  </AbsoluteFill>
);

const Grid: React.FC = () => {
  const items = [{i: '📄', t: 'Pagini', c: BLUE}, {i: '📢', t: 'Reclame', c: ORANGE}, {i: '📷', t: 'Instagram', c: PURPLE}, {i: '💬', t: 'WhatsApp', c: TEAL}];
  return (
    <>
      {items.map((it, k) => (
        <SlideUp key={k} delay={4 + k * 12} style={{left: 360 + (k % 2) * 330, top: 300 + Math.floor(k / 2) * 230}}>
          <div style={{...card, width: 300, height: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, borderColor: INK}}>
            <div style={{width: 84, height: 84, borderRadius: 22, background: it.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46}}>{it.i}</div>
            <div style={txt(36)}>{it.t}</div>
          </div>
        </SlideUp>
      ))}
    </>
  );
};

const SceneReach: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 360, top: 210}}><Tag>// LA CE AJUNG ESCROCII</Tag></Pop>
    <Grid />
  </AbsoluteFill>
);

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]; label?: string; ld?: number; lc?: string; ls?: number}> = ({tag, steps, label, ld = 0, lc = TEAL, ls = 34}) => (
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
    {label && <Pop delay={ld} style={{left: 350, top: 310 + steps.length * 165 + 20}}><Label bg={lc} size={ls}>{label}</Label></Pop>}
  </AbsoluteFill>
);

const SceneCheck: React.FC = () => <Steps tag="// ÎNAINTE SĂ TE CONECTEZI" label="ALTFEL NU INSTALEZI" ld={125} lc={RED} steps={[{d: 40, t: 'Verifici dezvoltatorul', c: BLUE}, {d: 95, t: 'Scrie „Meta Platforms”?', c: TEAL}]} />;
const SceneFix: React.FC = () => <Steps tag="// AI FOLOSIT UNA?" steps={[{d: 70, t: 'Ștergi aplicația', c: RED}, {d: 88, t: 'Schimbi parola', c: ORANGE}, {d: 112, t: 'Închizi sesiunile', c: TEAL}]} />;
const SceneHelp: React.FC = () => <Steps tag="// AU PLĂTIT CU CARDUL TĂU?" label="1911 = DNSC" ld={104} steps={[{d: 58, t: 'Suni la bancă', c: ORANGE}, {d: 82, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 430, top: 320}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}><Person c={ORANGE} s={2.1} /><Person c={TEAL} s={2.1} /><div style={{fontSize: 130, lineHeight: 1.2}}>💼</div></div></Pop>
    <Pop delay={12} style={{left: 440, top: 620}}><Label bg={ORANGE} size={38}>TRIMITE-LE CLIPUL</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ai', C: SceneHook, pose: 'think'},
  {at: 'În', C: SceneStore, pose: 'point'},
  {at: 'Te', C: SceneLogin, pose: 'point'},
  {at: 'dar', C: SceneSteal, pose: 'stop'},
  {at: 'Nici', C: Scene2FA, pose: 'stop'},
  {at: 'Escrocii', C: SceneReach, pose: 'think'},
  {at: 'Regula', C: SceneCheck, pose: 'point'},
  {at: 'Ai', C: SceneFix, pose: 'point'},
  {at: 'Au', C: SceneHelp, pose: 'point'},
  {at: 'Trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep07',
  ep: '// SECURITATE ONLINE · EP. 07',
  audio: 'ep07.wav',
  W: words,
  next: 'Urmărește pentru episodul 8',
  KEY: ['Meta?', 'false,', 'sesiunea.', 'pași', 'WhatsApp.', 'dezvoltatorul.', 'Platforms.', 'parola', 'bancă', '1911.', 'Facebook!'],
};
