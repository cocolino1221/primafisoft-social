import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep11.words.json';

// Episode 11 (sfat atemporal, 30 dec. 2026): pregătește telefonul înainte de petrecerea de Revelion –
// cod de blocare, localizarea telefonului pornită, iar dacă îl pierzi: blochezi cartela la operator și anunți banca.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const SceneParty: React.FC = () => {
  const f = useCurrentFrame();
  const sec = Math.min(59, 50 + Math.floor(f / 8));
  return (
    <AbsoluteFill>
      <Pop style={{left: 360, top: 230}}><div style={{fontSize: 120, transform: `rotate(${6 * Math.sin(f / 5)}deg)`}}>🎉</div></Pop>
      <Pop delay={4} style={{left: 860, top: 250}}><div style={{fontSize: 110, transform: `rotate(${-6 * Math.sin(f / 5)}deg)`}}>🥂</div></Pop>
      <SlideUp delay={6} style={{left: 450, top: 360}}>
        <Phone w={380}>
          <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', ...txt(30, '#6b7280', 700)}}>31 decembrie</div>
          <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 62, color: INK}}>23:59:{sec}</div>
        </Phone>
      </SlideUp>
      <Pop delay={30} style={{left: 370, top: 1190}}><div style={{transform: 'rotate(-4deg)', background: ORANGE, border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 26px', ...txt(46, '#fff'), whiteSpace: 'nowrap'}}>TELEFONUL E PREGĂTIT?</div></Pop>
    </AbsoluteFill>
  );
};

const App: React.FC<{e: string; t: string; d: number; x: number}> = ({e, t, d, x}) => (
  <Pop delay={d} style={{left: x, top: 420}}>
    <div style={{width: 150, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
      <div style={{width: 110, height: 110, borderRadius: 26, background: '#fff', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>{e}</div>
      <div style={{...txt(24, '#fff', 700), whiteSpace: 'nowrap'}}>{t}</div>
    </div>
  </Pop>
);

const SceneOpen: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// TELEFON PIERDUT, FĂRĂ COD</Tag></Pop>
    <SlideUp delay={4} style={{left: 350, top: 300}}>
      <div style={{...card, background: '#2b3a55', width: 670, height: 430}} />
    </SlideUp>
    <App e="🖼️" t="Poze" d={10} x={410} />
    <App e="💬" t="Mesaje" d={22} x={610} />
    <App e="🏦" t="Coduri bancă" d={34} x={810} />
    <Pop delay={20} style={{left: 850, top: 770}}><div style={{transform: 'scale(.75)', transformOrigin: 'top left'}}><Hacker /></div></Pop>
    <Pop delay={45} style={{left: 360, top: 800}}><Label bg={RED} size={40}>ORICINE LE VEDE</Label></Pop>
  </AbsoluteFill>
);

const SceneLock: React.FC = () => {
  const f = useCurrentFrame();
  const dots = Math.round(interpolate(f, [10, 40], [0, 6], clamp));
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PASUL 1</Tag></Pop>
      <SlideUp delay={4} style={{left: 360, top: 300}}>
        <Phone w={360}>
          <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontSize: 90}}>🔒</div>
          <div style={{position: 'absolute', top: 260, width: '100%', display: 'flex', justifyContent: 'center', gap: 16}}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{width: 28, height: 28, borderRadius: 14, border: `3px solid ${INK}`, background: i < dots ? INK : 'transparent'}} />
            ))}
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={30} style={{left: 790, top: 400}}>
        <div style={{...card, width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130}}>👆</div>
      </Pop>
      <Pop delay={45} style={{left: 745, top: 670}}><Label bg={TEAL} size={30}>COD SAU AMPRENTĂ</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneFind: React.FC = () => {
  const f = useCurrentFrame();
  const r = 40 + ((f * 2) % 90);
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PASUL 2: LOCALIZAREA</Tag></Pop>
      <SlideUp delay={4} style={{left: 350, top: 300}}>
        <div style={{...card, width: 670, height: 440, position: 'relative', overflow: 'hidden', background: '#dfe8d8'}}>
          {[90, 210, 330].map((y) => <div key={y} style={{position: 'absolute', left: 0, right: 0, top: y, height: 18, background: '#fff'}} />)}
          {[150, 400].map((x) => <div key={x} style={{position: 'absolute', top: 0, bottom: 0, left: x, width: 18, background: '#fff'}} />)}
          <div style={{position: 'absolute', left: 335 - r, top: 200 - r, width: r * 2, height: r * 2, borderRadius: r, border: `5px solid ${TEAL}`, opacity: 1 - (r - 40) / 90}} />
          <div style={{position: 'absolute', left: 290, top: 120, fontSize: 90}}>📍</div>
        </div>
      </SlideUp>
      <SlideUp delay={25} style={{left: 350, top: 770}}>
        <div style={{display: 'flex', gap: 24}}>
          <div style={{...card, width: 323, height: 100, background: TEAL, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>Găsește</div>
          <div style={{...card, width: 323, height: 100, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>Blochează</div>
        </div>
      </SlideUp>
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

const SceneLost: React.FC = () => <Steps tag="// L-AI PIERDUT?" steps={[{d: 4, t: 'Îl blochezi de la distanță', c: RED}, {d: 30, t: 'Operatorul blochează cartela', c: ORANGE}, {d: 60, t: 'Anunți banca 🏦', c: TEAL}]} />;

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
  {at: 'Pleci', C: SceneParty, pose: 'think'},
  {at: 'Dacă', C: SceneOpen, pose: 'stop'},
  {at: 'Pune', C: SceneLock, pose: 'point'},
  {at: 'Pornește', C: SceneFind, pose: 'point'},
  {at: 'Dacă', C: SceneLost, pose: 'stop'},
  {at: 'Dă', C: SceneFollow, pose: 'idle'},
]);

export const META = {
  id: 'Ep11',
  ep: '// SECURITATE ONLINE · EP. 11',
  audio: 'ep11.wav',
  W: words,
  next: 'Urmărește pentru episodul 12',
  hook: 'Pleci la petrecere de Revelion?',
  KEY: ['Revelion?', 'telefonul', 'cod,', 'bancă.', 'amprentă.', 'localizare', 'distanță.', 'cartela', 'banca.', 'follow,'],
};
