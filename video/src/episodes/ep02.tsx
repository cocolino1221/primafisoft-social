import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Phone, Bubble, Browser, Label, Person, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep02.words.json';

// Episode 2: rețele Wi-Fi false în aeroport (avertizare DNSC, dec. 2026)

const WifiIcon: React.FC<{size?: number; color?: string}> = ({size = 44, color = INK}) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 50 40">
    <path d="M3 14 q22 -20 44 0" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <path d="M11 22 q14 -12 28 0" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <path d="M19 30 q6 -5 12 0" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <circle cx="25" cy="36" r="3.5" fill={color} />
  </svg>
);

const NetRow: React.FC<{name: string; lock?: boolean; hl?: string}> = ({name, lock, hl}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `3px solid ${hl || INK}`, borderRadius: 16, padding: '14px 16px', marginBottom: 14}}>
    <WifiIcon size={36} />
    <div style={{flex: 1, fontFamily: MONO, fontSize: 21, color: INK, fontWeight: 700}}>{name}</div>
    {lock && <div style={{fontSize: 24}}>🔒</div>}
  </div>
);

const SceneAirport: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pop style={{left: 330, top: 200}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: '#fff'}}>✈ Poarta 12 · Îmbarcare 21:40</div>
      </Pop>
      <SlideUp delay={8} style={{left: 420, top: 320}}>
        <Phone w={400}>
          <div style={{position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 26, color: '#6b6f78'}}>Rețele Wi-Fi</div>
          <div style={{position: 'absolute', top: 140, left: 20, right: 20}}>
            {['Aeroport_WiFi_Gratis', 'Aeroport-WiFi-Free', 'Cafenea_Terminal'].map((n, i) => (
              <Pop key={n} delay={20 + i * 10} style={{position: 'relative'}}><NetRow name={n} lock={i === 2} /></Pop>
            ))}
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={50} style={{left: 860, top: 300}}>
        <div style={{width: 110, height: 110, borderRadius: 60, background: '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: INK, transform: `rotate(${Math.sin(f / 6) * 8}deg)`}}>?</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneWarn: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 380, top: 400}}>
      <svg width={440} height={400} viewBox="0 0 440 400" style={{transform: 'rotate(-4deg)', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.45))'}}>
        <path d="M220 20 L420 380 H20 Z" fill={ORANGE} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
        <rect x="200" y="130" width="40" height="150" rx="14" fill="#fff" />
        <circle cx="220" cy="325" r="24" fill="#fff" />
      </svg>
    </Pop>
  </AbsoluteFill>
);

const SceneTwins: React.FC = () => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [95, 115], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Pop style={{left: 330, top: 220}}>
        <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// AVERTIZARE DNSC</div>
      </Pop>
      <SlideUp delay={10} style={{left: 330, top: 310}}>
        <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 34}}>
          <NetRow name="Aeroport_WiFi_Gratis" hl={reveal > 0.5 ? TEAL : INK} />
          <NetRow name="Aeroport_WiFi_Gratis_" hl={reveal > 0.5 ? RED : INK} />
          <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 30, color: INK, marginTop: 10}}>Care e cea adevărată?</div>
        </div>
      </SlideUp>
      <div style={{position: 'absolute', left: 900, top: 340, transform: `scale(${reveal})`}}><Check ok size={80} /></div>
      <div style={{position: 'absolute', left: 900, top: 430, transform: `scale(${reveal})`}}><Check ok={false} size={80} /></div>
      <Pop delay={40} style={{left: 360, top: 700}}><Label bg={RED}>REȚEA FALSĂ, NUME APROAPE IDENTIC</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneIntercept: React.FC = () => {
  const f = useCurrentFrame();
  const items = ['parolă', 'email', 'cont'];
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 360, top: 260}}>
        <Phone w={250}>
          <div style={{position: 'absolute', top: 120, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><WifiIcon size={90} color={ORANGE} /></div>
        </Phone>
      </SlideUp>
      <Pop delay={15} style={{left: 760, top: 300}}><Hacker s={0.95} /></Pop>
      {items.map((t, i) => {
        const p = interpolate(f, [25 + i * 14, 60 + i * 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={t} style={{position: 'absolute', left: 560 + p * 220, top: 360 + i * 90 - p * 40, opacity: p > 0 && p < 1 ? 1 : 0}}>
            <Label bg={RED} size={24}>{t}</Label>
          </div>
        );
      })}
      <Pop delay={55} style={{left: 360, top: 680}}><Label bg={RED}>TOT CE SCRII TRECE PE LA EI</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneFakeBank: React.FC = () => {
  const f = useCurrentFrame();
  const mag = interpolate(f, [40, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 330, top: 280}}>
        <Browser url="banca-ta.login-sigur.net" urlColor={mag > 0.5 ? RED : INK} w={680}>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 38, color: INK}}>🏦 Autentificare</div>
          {['Utilizator', 'Parolă'].map((t) => (
            <div key={t} style={{marginTop: 18}}>
              <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 24, color: '#555', marginBottom: 6}}>{t}</div>
              <div style={{height: 56, background: '#fff', border: `3px solid ${INK}`, borderRadius: 12}} />
            </div>
          ))}
          <div style={{marginTop: 22, background: ORANGE, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, textAlign: 'center', padding: '16px 0', borderRadius: 14, border: `4px solid ${INK}`}}>Intră în cont</div>
        </Browser>
      </SlideUp>
      <div style={{position: 'absolute', left: 450, top: 284, transform: `scale(${mag})`, opacity: mag}}>
        <div style={{width: 520, height: 76, borderRadius: 50, border: `8px solid ${RED}`}} />
      </div>
      <Pop delay={55} style={{left: 600, top: 860}}><Label bg={RED}>PAGINĂ FALSĂ</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneAsk: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 330, top: 220}}>
      <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// REGULA 1</div>
    </Pop>
    <SlideUp delay={8} style={{left: 330, top: 300}}>
      <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 36, display: 'flex', alignItems: 'center', gap: 26}}>
        <Check ok />
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 42, color: INK, lineHeight: 1.15}}>Întrebi personalul<br />numele exact al rețelei</div>
      </div>
    </SlideUp>
    <Pop delay={30} style={{left: 420, top: 620}}><Person s={2.2} c={TEAL} /></Pop>
    <Pop delay={45} style={{left: 600, top: 640}}>
      <div style={{width: 380}}><Bubble>Rețeaua noastră e<br /><b>Aeroport_WiFi_Gratis</b></Bubble></div>
    </Pop>
  </AbsoluteFill>
);

const SceneToggle: React.FC = () => {
  const f = useCurrentFrame();
  const off = interpolate(f, [25, 35], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Pop style={{left: 330, top: 220}}>
        <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// REGULA 2</div>
      </Pop>
      <SlideUp delay={5} style={{left: 330, top: 320}}>
        <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 36}}>
          <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 26, color: '#6b6f78', marginBottom: 20}}>Setări › Wi-Fi</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: INK}}>Conectare automată</div>
            <div style={{width: 130, height: 70, borderRadius: 40, border: `4px solid ${INK}`, background: off > 0.5 ? TEAL : '#c9cbd1', position: 'relative'}}>
              <div style={{position: 'absolute', top: 5, left: 5 + off * 60, width: 52, height: 52, borderRadius: 30, background: '#fff', border: `3px solid ${INK}`}} />
            </div>
          </div>
        </div>
      </SlideUp>
      <Pop delay={40} style={{left: 600, top: 620}}><Label bg={TEAL}>OPRITĂ</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneMobile: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 330, top: 220}}>
      <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// REGULA 3 · BANCA</div>
    </Pop>
    <SlideUp delay={5} style={{left: 330, top: 320}}>
      <div style={{width: 310, height: 300, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        <WifiIcon size={120} />
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: INK}}>Wi-Fi public</div>
      </div>
    </SlideUp>
    <Pop delay={25} style={{left: 440, top: 560}}><Check ok={false} size={110} /></Pop>
    <SlideUp delay={30} style={{left: 680, top: 320}}>
      <div style={{width: 310, height: 300, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 10, height: 110}}>
          {[40, 60, 80, 105].map((h) => <div key={h} style={{width: 24, height: h, background: TEAL, border: `4px solid ${INK}`, borderRadius: 6}} />)}
        </div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: INK}}>Date mobile</div>
      </div>
    </SlideUp>
    <Pop delay={50} style={{left: 790, top: 560}}><Check ok size={110} /></Pop>
  </AbsoluteFill>
);

const Scene2FA: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 330, top: 220}}>
      <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// REGULA 4</div>
    </Pop>
    <SlideUp delay={5} style={{left: 330, top: 300}}>
      <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 36}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: INK}}>🔐 Autentificare în doi pași</div>
        <div style={{display: 'flex', gap: 14, marginTop: 26}}>
          {'482913'.split('').map((d, i) => (
            <Pop key={i} delay={20 + i * 5} style={{position: 'relative'}}>
              <div style={{width: 84, height: 100, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 56, color: INK}}>{d}</div>
            </Pop>
          ))}
        </div>
      </div>
    </SlideUp>
    <Pop delay={55} style={{left: 360, top: 680}}><Label bg={TEAL}>PAROLA SINGURĂ NU MAI AJUNGE</Label></Pop>
  </AbsoluteFill>
);

const SceneHelp: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 330, top: 270}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: '#fff'}}>Ai pățit-o?</div>
    </Pop>
    <SlideUp delay={15} style={{left: 330, top: 400}}>
      <div style={{width: 660, display: 'flex', alignItems: 'center', gap: 28, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 30}}>
        <div style={{fontSize: 80}}>🏦</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: INK}}>Sună la bancă</div>
      </div>
    </SlideUp>
    <SlideUp delay={45} style={{left: 330, top: 600}}>
      <div style={{width: 660, display: 'flex', alignItems: 'center', gap: 28, background: ORANGE, borderRadius: 30, border: `5px solid ${INK}`, padding: 30}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 110, color: '#fff', letterSpacing: -3}}>1911</div>
        <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 32, color: '#fff', lineHeight: 1.2}}>Raportezi<br />la DNSC</div>
      </div>
    </SlideUp>
    <Pop delay={75} style={{left: 330, top: 860}}>
      <div style={{fontFamily: MONO, fontSize: 30, color: '#bdbdc7'}}>sau pnrisc.dnsc.ro</div>
    </Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ești', C: SceneAirport, pose: 'think'},
  {at: 'Stai', C: SceneWarn, pose: 'stop'},
  {at: 'Directoratul', C: SceneTwins, pose: 'point'},
  {at: 'Te', C: SceneIntercept, pose: 'stop'},
  {at: 'Parole', C: SceneFakeBank, pose: 'think'},
  {at: 'Regula', C: SceneAsk, pose: 'point'},
  {at: 'Oprești', C: SceneToggle, pose: 'point'},
  {at: 'Pentru', C: SceneMobile, pose: 'point'},
  {at: 'Și', C: Scene2FA, pose: 'idle'},
  {at: 'Ai', C: SceneHelp, pose: 'idle'},
]);

export const META = {
  id: 'Ep02',
  ep: '// SECURITATE ONLINE · EP. 02',
  audio: 'ep02.wav',
  W: words,
  next: 'Urmărește pentru episodul 3',
  KEY: ['aeroport', 'Wi-Fi', 'false,', 'identice', 'oficială.', 'Parole,', 'bancă.', 'Regula', 'personalul', 'automată.', 'mobile,', 'doi', 'pași.', 'bancă', '1911.'],
};
