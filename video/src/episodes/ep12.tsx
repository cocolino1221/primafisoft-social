import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Browser, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep12.words.json';

// Episode 12 (sfat atemporal, 31 dec. 2026): SMS-uri false cu amenzi de viteză în numele Ministerului Transporturilor,
// cu link spre o copie a Ghișeul.ro care cere datele cardului (avertizări DNSC, iulie 2026). Verifici doar pe site-ul oficial.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const Sms: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{margin: '0 18px', background: '#fff', border: `3px solid ${INK}`, borderRadius: '6px 22px 22px 22px', padding: '16px 18px', ...txt(23, INK, 500), lineHeight: 1.35}}>{children}</div>
);

const SceneSms: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 500, top: 230}}>
        <Phone w={400}>
          <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', ...txt(24, '#6b7280', 700)}}>Mesaje · acum</div>
          <div style={{position: 'absolute', top: 130, width: '100%'}}>
            <Sms>
              <b>AMENDĂ NEACHITATĂ</b>
              <br />Ați depășit viteza legală. Plătiți urgent:
              <br /><span style={{fontFamily: MONO, color: RED, fontSize: 21}}>ghiseu-amenzi.top/plata</span>
            </Sms>
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={20} style={{left: 900, top: 200}}>
        <div style={{fontSize: 110, transform: `rotate(${10 * Math.sin(f / 3)}deg)`}}>📩</div>
      </Pop>
      <Pop delay={34} style={{left: 450, top: 1030}}>
        <div style={{transform: 'rotate(-4deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 26px', ...txt(46, '#fff'), whiteSpace: 'nowrap'}}>AMENDA NU EXISTĂ</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneFake: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// „DE LA MINISTER”</Tag></Pop>
    <SlideUp delay={4} style={{left: 360, top: 300}}>
      <div style={{...card, width: 660, padding: 30, display: 'flex', alignItems: 'center', gap: 30}}>
        <div style={{fontSize: 130}}>📷</div>
        <div>
          <div style={txt(40)}>„Depășire de viteză”</div>
          <div style={{...txt(30, '#6b7280', 600), marginTop: 8}}>„surprinsă de radar”</div>
        </div>
      </div>
    </SlideUp>
    <Pop delay={30} style={{left: 360, top: 620}}>
      <div style={{...card, width: 660, padding: '20px 30px', background: '#fff', display: 'flex', alignItems: 'center', gap: 24}}>
        <Check ok={false} size={80} />
        <div style={txt(38)}>Nicio amendă reală</div>
      </div>
    </Pop>
    <Pop delay={20} style={{left: 830, top: 800}}><div style={{transform: 'scale(.75)', transformOrigin: 'top left'}}><Hacker /></div></Pop>
  </AbsoluteFill>
);

const ScenePressure: React.FC = () => {
  const f = useCurrentFrame();
  const h = Math.max(0, 47 - Math.floor(f / 6));
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PRESIUNE</Tag></Pop>
      <SlideUp delay={2} style={{left: 360, top: 300}}>
        <div style={{...card, width: 660, height: 300, background: INK, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
          <div style={txt(34, '#bdbdc7', 700)}>Plătiți în</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 110, color: RED}}>{String(h).padStart(2, '0')}:59:59</div>
        </div>
      </SlideUp>
      <Pop delay={14} style={{left: 380, top: 650}}><Label bg={ORANGE} size={40}>+ PENALITĂȚI!</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneSite: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [20, 60], [0, 16], clamp));
  const digits = '4712 0931 5546 2290'.replace(/ /g, '').slice(0, n).replace(/(.{4})/g, '$1 ');
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// COPIE FALSĂ</Tag></Pop>
      <SlideUp delay={4} style={{left: 355, top: 300}}>
        <Browser url="ghiseu-amenzi.top" urlColor={RED} w={670}>
          <div style={txt(36)}>Plată amendă</div>
          <div style={{...txt(30, ORANGE), marginTop: 6}}>Introduceți datele cardului</div>
          {['Număr card', 'Expiră', 'CVV'].map((l, i) => (
            <div key={l} style={{marginTop: 18}}>
              <div style={txt(22, '#6b7280', 600)}>{l}</div>
              <div style={{marginTop: 6, height: 58, background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '0 16px', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 28, color: INK}}>
                {i === 0 ? digits : i === 1 && n > 15 ? '08/29' : i === 2 && n > 15 ? '•••' : ''}
              </div>
            </div>
          ))}
        </Browser>
      </SlideUp>
      <Pop delay={50} style={{left: 640, top: 940}}><Label bg={RED} size={34}>DATELE MERG LA HOȚ</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneStop: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 520, top: 300}}>
      <div style={{width: 330, height: 330, borderRadius: 165, background: RED, border: `8px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(150, '#fff')}}>✋</div>
    </Pop>
    <Pop delay={10} style={{left: 420, top: 700}}>
      <div style={{background: INK, border: `6px solid #fff`, borderRadius: 22, padding: '14px 34px', ...txt(60, '#fff'), whiteSpace: 'nowrap'}}>NU APĂSA PE LINK</div>
    </Pop>
  </AbsoluteFill>
);

const SceneOfficial: React.FC = () => {
  const f = useCurrentFrame();
  const url = 'ghiseul.ro';
  const n = Math.round(interpolate(f, [8, 40], [0, url.length], clamp));
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// SCRII TU ADRESA</Tag></Pop>
      <SlideUp delay={4} style={{left: 355, top: 300}}>
        <Browser url={url.slice(0, n) + (f % 20 < 10 ? '|' : '')} urlColor={TEAL} w={670}>
          <div style={txt(36)}>Ghișeul.ro</div>
          <div style={{...txt(28, '#6b7280', 600), marginTop: 8}}>Site-ul oficial de plăți</div>
          <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 20}}>
            <Check ok size={70} />
            <div style={txt(32)}>Vezi aici dacă ai amenzi</div>
          </div>
        </Browser>
      </SlideUp>
      <Pop delay={40} style={{left: 380, top: 760}}><Label bg={TEAL} size={32}>NU DIN LINKUL DIN SMS</Label></Pop>
    </AbsoluteFill>
  );
};

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]}> = ({tag, steps}) => (
  <AbsoluteFill>
    <Pop style={{left: 345, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 345, top: 310 + i * 170}}>
        <div style={{...card, width: 670, height: 140, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(38)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
  </AbsoluteFill>
);

const ScenePaid: React.FC = () => <Steps tag="// AI PLĂTIT DEJA?" steps={[{d: 4, t: 'Suni la bancă 🏦', c: RED}, {d: 25, t: 'Blochezi cardul', c: ORANGE}, {d: 45, t: 'Raportezi la 1911', c: TEAL}]} />;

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
  {at: 'Ai', C: SceneSms, pose: 'think'},
  {at: 'Escrocii', C: SceneFake, pose: 'stop'},
  {at: 'Te', C: ScenePressure, pose: 'stop'},
  {at: 'Linkul', C: SceneSite, pose: 'point'},
  {at: 'Nu', C: SceneStop, pose: 'stop'},
  {at: 'Verifică', C: SceneOfficial, pose: 'point'},
  {at: 'Ai', C: ScenePaid, pose: 'point'},
  {at: 'Dă', C: SceneFollow, pose: 'idle'},
]);

export const META = {
  id: 'Ep12',
  ep: '// SECURITATE ONLINE · EP. 12',
  audio: 'ep12.wav',
  W: words,
  next: 'Urmărește pentru episodul 13',
  hook: 'Ai primit SMS cu amendă de plătit?',
  KEY: ['SMS', 'amendă', 'Transporturilor,', 'există.', 'penalități.', 'falsă', 'cardului.', 'link.', 'oficial,', '1911.', 'follow,'],
};
