import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep13.words.json';

// Episode 13 (sfat atemporal, 1 ian. 2027): după sărbători, mulți își vând telefonul vechi pe OLX.
// Înainte: copie de siguranță, ieșire din contul Google / iCloud, resetare din fabrică, scoți cartela și cardul, nu dai coduri din SMS.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const SceneSell: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 500, top: 230}}>
        <Phone w={400}>
          <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', ...txt(24, '#6b7280', 700)}}>Anunț nou</div>
          <div style={{position: 'absolute', top: 120, left: 24, right: 24}}>
            <div style={{height: 230, borderRadius: 18, background: 'linear-gradient(160deg,#3d5a80,#98c1d9)', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120}}>📱</div>
            <div style={{...txt(30), marginTop: 16}}>Vând telefon</div>
            <div style={{...txt(24, '#6b7280', 600), marginTop: 4}}>stare foarte bună</div>
            <div style={{...txt(40, TEAL), marginTop: 10}}>800 lei</div>
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={20} style={{left: 900, top: 210}}>
        <div style={{fontSize: 110, transform: `rotate(${10 * Math.sin(f / 3)}deg)`}}>🏷️</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneLife: React.FC = () => {
  const items = [['📷', 'Poze'], ['💬', 'Mesaje'], ['🏦', 'Banca'], ['🔑', 'Parole'], ['👥', 'Contacte'], ['✉️', 'Email']];
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// CE E ÎN TELEFON</Tag></Pop>
      {items.map(([e, l], i) => (
        <Pop key={l} delay={4 + i * 5} style={{left: 360 + (i % 3) * 226, top: 300 + Math.floor(i / 3) * 210}}>
          <div style={{...card, width: 206, height: 190, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            <div style={{fontSize: 84}}>{e}</div>
            <div style={txt(30)}>{l}</div>
          </div>
        </Pop>
      ))}
      <Pop delay={40} style={{left: 380, top: 760}}>
        <div style={{transform: 'rotate(-3deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 26px', ...txt(44, '#fff'), whiteSpace: 'nowrap'}}>TOATĂ VIAȚA TA E AICI</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneBackup: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 60], [0, 100], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PASUL 1</Tag></Pop>
      <SlideUp delay={4} style={{left: 360, top: 300}}>
        <div style={{...card, width: 660, padding: 34}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{fontSize: 110}}>☁️</div>
            <div style={txt(40)}>Copie de siguranță</div>
          </div>
          <div style={{marginTop: 24, height: 44, borderRadius: 22, border: `4px solid ${INK}`, background: '#fff', overflow: 'hidden'}}>
            <div style={{width: `${p}%`, height: '100%', background: TEAL}} />
          </div>
          <div style={{...txt(30, '#6b7280', 700), marginTop: 12, fontFamily: MONO}}>{Math.round(p)}%</div>
        </div>
      </SlideUp>
      {['Poze', 'Contacte'].map((l, i) => (
        <Pop key={l} delay={30 + i * 12} style={{left: 380 + i * 330, top: 720}}>
          <div style={{...card, background: '#fff', width: 300, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16}}>
            <Check ok size={60} />
            <div style={txt(34)}>{l}</div>
          </div>
        </Pop>
      ))}
    </AbsoluteFill>
  );
};

const SceneLogout: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// PASUL 2</Tag></Pop>
    {['Contul Google', 'Contul iCloud'].map((l, i) => (
      <SlideUp key={l} delay={4 + i * 14} style={{left: 360, top: 300 + i * 190}}>
        <div style={{...card, width: 660, height: 160, padding: '0 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={txt(40)}>{l}</div>
          <div style={{background: INK, color: '#fff', borderRadius: 16, padding: '12px 22px', ...txt(30, '#fff'), whiteSpace: 'nowrap'}}>Ieși ⇥</div>
        </div>
      </SlideUp>
    ))}
    <Pop delay={40} style={{left: 370, top: 720}}><Label bg={ORANGE} size={32}>ALTFEL TELEFONUL RĂMÂNE BLOCAT</Label></Pop>
  </AbsoluteFill>
);

const SceneReset: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [12, 70], [0, 100], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PASUL 3</Tag></Pop>
      <SlideUp delay={4} style={{left: 500, top: 290}}>
        <Phone w={400}>
          <div style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center'}}>
            <div style={{fontSize: 110, transform: `rotate(${f * 6}deg)`, display: 'inline-block'}}>🔄</div>
            <div style={{...txt(30), marginTop: 20, padding: '0 20px'}}>Resetare la valorile din fabrică</div>
            <div style={{margin: '26px 30px 0', height: 30, borderRadius: 15, border: `3px solid ${INK}`, background: '#fff', overflow: 'hidden'}}>
              <div style={{width: `${p}%`, height: '100%', background: ORANGE}} />
            </div>
            <div style={{...txt(24, '#6b7280', 700), marginTop: 14}}>{p < 100 ? 'Se șterg toate datele…' : 'Gata, telefon curat ✓'}</div>
          </div>
        </Phone>
      </SlideUp>
    </AbsoluteFill>
  );
};

const SceneSim: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [10, 35], [0, 160], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// PASUL 4</Tag></Pop>
      {[['📶', 'Cartela SIM'], ['💾', 'Cardul de memorie']].map(([e, l], i) => (
        <div key={l} style={{position: 'absolute', left: 360 + (i === 0 ? out : out * 0.6), top: 300 + i * 220}}>
          <Pop delay={i * 8}>
            <div style={{...card, width: 520, height: 180, padding: '0 28px', display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{fontSize: 90}}>{e}</div>
              <div style={txt(38)}>{l}</div>
            </div>
          </Pop>
        </div>
      ))}
      <Pop delay={40} style={{left: 380, top: 780}}><Label bg={TEAL} size={34}>LE PĂSTREZI TU</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneCode: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// „CUMPĂRĂTORUL”</Tag></Pop>
    <SlideUp delay={4} style={{left: 360, top: 300}}>
      <div style={{...card, width: 660, padding: 30, background: '#fff'}}>
        <div style={txt(28, '#6b7280', 700)}>Mesaj · acum</div>
        <div style={{...txt(36), marginTop: 10}}>„Îmi dai codul primit prin SMS?”</div>
      </div>
    </SlideUp>
    <Pop delay={24} style={{left: 360, top: 580}}>
      <div style={{...card, width: 660, height: 150, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 80, color: '#fff', letterSpacing: 8}}>482 913</div>
        <Check ok={false} size={80} />
      </div>
    </Pop>
    <Pop delay={44} style={{left: 380, top: 790}}><Label bg={RED} size={36}>NU DA CODUL NIMĂNUI</Label></Pop>
  </AbsoluteFill>
);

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
  {at: 'Vinzi', C: SceneSell, pose: 'think'},
  {at: 'Nul', C: SceneLife, pose: 'stop'},
  {at: 'Întâi', C: SceneBackup, pose: 'point'},
  {at: 'Apoi', C: SceneLogout, pose: 'point'},
  {at: 'Reseteazăl', C: SceneReset, pose: 'point'},
  {at: 'Scoate', C: SceneSim, pose: 'point'},
  {at: 'nu', C: SceneCode, pose: 'stop'},
  {at: 'Dă', C: SceneFollow, pose: 'idle'},
]);

export const META = {
  id: 'Ep13',
  ep: '// SECURITATE ONLINE · EP. 13',
  audio: 'ep13.wav',
  W: words,
  next: 'Urmărește pentru episodul 14',
  hook: 'Vinzi telefonul vechi pe OLX?',
  KEY: ['OLX?', 'viața', 'siguranță', 'Google', 'iCloud,', 'fabrică.', 'cartela', 'memorie.', 'codurile', 'SMS.', 'follow,'],
};
