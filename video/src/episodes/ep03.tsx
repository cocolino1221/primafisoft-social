import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep03.words.json';

// Episode 3: actualizările Windows din 8 decembrie (avertizare DNSC, dec. 2026)

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>{children}</div>
);

const Laptop: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 660, children}) => (
  <div style={{width: w}}>
    <div style={{width: w, height: w * 0.62, background: INK, borderRadius: 26, padding: 16, boxShadow: '0 40px 80px rgba(0,0,0,.5)'}}>
      <div style={{width: '100%', height: '100%', background: '#2c4a7a', borderRadius: 12, position: 'relative', overflow: 'hidden'}}>{children}</div>
    </div>
    <div style={{width: w + 60, marginLeft: -30, height: 26, background: '#3a3a44', borderRadius: '0 0 30px 30px', border: `4px solid ${INK}`}} />
  </div>
);

const Btn: React.FC<{children: React.ReactNode; primary?: boolean; size?: number}> = ({children, primary, size = 28}) => (
  <div style={{background: primary ? ORANGE : '#fff', color: primary ? '#fff' : INK, fontFamily: 'Inter', fontWeight: 800, fontSize: size, padding: '14px 22px', borderRadius: 14, border: `4px solid ${INK}`, textAlign: 'center'}}>{children}</div>
);

const Cursor: React.FC = () => (
  <svg width={48} height={60} viewBox="0 0 48 60"><path d="M4 4 L4 48 L16 37 L25 56 L33 52 L24 34 L40 34 Z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></svg>
);

const SceneLater: React.FC = () => {
  const f = useCurrentFrame();
  const mx = interpolate(f, [15, 32], [560, 470], clamp);
  const my = interpolate(f, [15, 32], [360, 300], clamp);
  const press = f > 32 && f < 38 ? 0.92 : 1;
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 340, top: 240}}>
        <Laptop>
          <Pop delay={8} style={{left: 50, top: 40}}>
            <div style={{width: 528, background: CARD, borderRadius: 18, border: `4px solid ${INK}`, padding: 24}}>
              <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 32, color: INK}}>🔄 Actualizări disponibile</div>
              <div style={{fontFamily: 'Inter', fontWeight: 500, fontSize: 22, color: '#555', marginTop: 8}}>Repornește pentru a le instala.</div>
              <div style={{display: 'flex', gap: 16, marginTop: 22}}>
                <div style={{flex: 1}}><Btn primary size={24}>Repornește acum</Btn></div>
                <div style={{flex: 1, transform: `scale(${press})`}}><Btn size={24}>Mai târziu</Btn></div>
              </div>
            </div>
          </Pop>
          <div style={{position: 'absolute', left: mx, top: my}}><Cursor /></div>
        </Laptop>
      </SlideUp>
      <Pop delay={40} style={{left: 640, top: 760}}><Label bg={RED}>A 5-A OARĂ...</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneToday: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 380, top: 330}}>
      <div style={{width: 440, height: 440, borderRadius: 240, background: ORANGE, border: `12px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)', boxShadow: '0 30px 40px rgba(0,0,0,.45)'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 150, color: '#fff', letterSpacing: -4}}>AZI</div>
      </div>
    </Pop>
  </AbsoluteFill>
);

const SceneCalendar: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// MICROSOFT · 8 DEC.</Tag></Pop>
    <SlideUp delay={6} style={{left: 360, top: 310}}>
      <div style={{width: 300, background: CARD, borderRadius: 26, border: `5px solid ${INK}`, overflow: 'hidden', textAlign: 'center'}}>
        <div style={{background: RED, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 36, padding: '12px 0', borderBottom: `5px solid ${INK}`}}>DECEMBRIE</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 170, color: INK, lineHeight: 1.1, padding: '10px 0 20px'}}>8</div>
      </div>
    </SlideUp>
    <SlideUp delay={22} style={{left: 700, top: 330}}>
      <div style={{width: 300, display: 'flex', flexDirection: 'column', gap: 16}}>
        {['Windows', '.NET', 'Defender'].map((t, i) => (
          <Pop key={t} delay={24 + i * 8} style={{position: 'relative'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `4px solid ${INK}`, borderRadius: 16, padding: '12px 16px'}}>
              <div style={{fontSize: 30}}>🛠</div>
              <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 30, color: INK}}>{t}</div>
            </div>
          </Pop>
        ))}
      </div>
    </SlideUp>
    <Pop delay={55} style={{left: 360, top: 720}}><Label bg={TEAL}>REPARAȚII PENTRU BREȘE GRAVE</Label></Pop>
  </AbsoluteFill>
);

const SceneExploited: React.FC = () => {
  const f = useCurrentFrame();
  const crack = interpolate(f, [20, 40], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 360, top: 260}}>
        <svg width={320} height={380} viewBox="0 0 320 380" style={{filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.45))'}}>
          <path d="M160 14 L296 64 V180 Q296 300 160 366 Q24 300 24 180 V64 Z" fill={CARD} stroke={INK} strokeWidth="12" strokeLinejoin="round" />
          <path d="M150 40 L180 130 L130 190 L190 260 L160 340" fill="none" stroke={RED} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="420" strokeDashoffset={420 * (1 - crack)} />
        </svg>
      </Pop>
      <Pop delay={15} style={{left: 760, top: 290}}><Hacker s={0.95} /></Pop>
      <Pop delay={45} style={{left: 360, top: 720}}><Label bg={RED}>DEJA FOLOSITĂ ÎN ATACURI</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneDNSC: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// RECOMANDARE DNSC</Tag></Pop>
    <SlideUp delay={8} style={{left: 340, top: 310}}>
      <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 36, display: 'flex', alignItems: 'center', gap: 26}}>
        <Check ok />
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: INK, lineHeight: 1.15}}>Instalează<br />actualizările<br />cât mai repede</div>
      </div>
    </SlideUp>
    <Pop delay={40} style={{left: 520, top: 680}}><Label bg={ORANGE} size={34}>NU AMÂNA</Label></Pop>
  </AbsoluteFill>
);

const SceneSteps: React.FC = () => {
  const f = useCurrentFrame();
  // timings relative to scene start (Acasă ~16.45s): Setări ~1.8s, Update ~2.9s, Caută ~3.8s, repornești ~5.1s
  const prog = interpolate(f, [120, 150], [0, 1], clamp);
  const steps = [
    {d: 50, t: 'Setări', icon: '⚙️'},
    {d: 74, t: 'Windows Update', icon: '🔄'},
  ];
  return (
    <AbsoluteFill>
      <Pop style={{left: 340, top: 220}}><Tag>// ACASĂ, ÎN 3 PAȘI</Tag></Pop>
      <SlideUp delay={5} style={{left: 340, top: 300}}>
        <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 32}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', minHeight: 70}}>
            {steps.map((s, i) => (
              <React.Fragment key={s.t}>
                {i > 0 && <Pop delay={s.d - 4} style={{position: 'relative'}}><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: INK}}>›</div></Pop>}
                <Pop delay={s.d} style={{position: 'relative'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `4px solid ${INK}`, borderRadius: 14, padding: '10px 16px', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, color: INK}}>{s.icon} {s.t}</div>
                </Pop>
              </React.Fragment>
            ))}
          </div>
          <Pop delay={112} style={{position: 'relative', marginTop: 26}}>
            <Btn primary size={34}>Caută actualizări</Btn>
          </Pop>
          <div style={{marginTop: 26, height: 34, background: '#fff', border: `4px solid ${INK}`, borderRadius: 18, overflow: 'hidden', opacity: f > 120 ? 1 : 0}}>
            <div style={{width: `${prog * 100}%`, height: '100%', background: TEAL}} />
          </div>
        </div>
      </SlideUp>
      <Pop delay={150} style={{left: 520, top: 760}}><Label bg={TEAL} size={34}>🔁 REPORNEȘTI</Label></Pop>
    </AbsoluteFill>
  );
};

const Server: React.FC<{hl?: boolean}> = ({hl}) => (
  <div style={{width: 170, background: '#2a2a33', border: `5px solid ${INK}`, borderRadius: 16, padding: 12, display: 'flex', flexDirection: 'column', gap: 10}}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{height: 34, background: '#3a3a44', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px'}}>
        <div style={{width: 12, height: 12, borderRadius: 6, background: hl ? ORANGE : TEAL}} />
        <div style={{flex: 1, height: 6, background: '#55555f', borderRadius: 3}} />
      </div>
    ))}
  </div>
);

const SceneServers: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// ÎN FIRMĂ</Tag></Pop>
    <Pop delay={8} style={{left: 560, top: 300}}>
      <div style={{width: 200, height: 200, borderRadius: 110, background: '#2c4a7a', border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120}}>🌐</div>
    </Pop>
    <SlideUp delay={20} style={{left: 360, top: 540}}><Server hl /></SlideUp>
    <SlideUp delay={28} style={{left: 575, top: 540}}><Server /></SlideUp>
    <SlideUp delay={36} style={{left: 790, top: 540}}><Server /></SlideUp>
    <Pop delay={45} style={{left: 400, top: 470}}><Label bg={ORANGE} size={26}>PRIMUL</Label></Pop>
    <Pop delay={55} style={{left: 360, top: 790}}><Label bg={ORANGE}>EXPUSE LA INTERNET = ÎNTÂI</Label></Pop>
  </AbsoluteFill>
);

const SceneWin10: React.FC = () => {
  const f = useCurrentFrame();
  const arrow = interpolate(f, [40, 60], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 340, top: 300}}>
        <div style={{width: 300, height: 300, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: INK}}>Windows 10</div>
          <Label bg={RED} size={24}>FĂRĂ SUPORT</Label>
        </div>
      </SlideUp>
      <div style={{position: 'absolute', left: 648, top: 442, width: 48 * arrow, height: 16, background: '#fff', borderRadius: 8}} />
      <Pop delay={55} style={{left: 700, top: 300}}>
        <div style={{width: 300, height: 300, background: CARD, borderRadius: 30, border: `5px solid ${TEAL}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
          <div style={{fontSize: 90}}>💻</div>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: INK}}>Sistem nou</div>
        </div>
      </Pop>
      <Pop delay={70} style={{left: 450, top: 680}}><Label bg={TEAL}>FĂRĂ UPDATE = UȘĂ DESCHISĂ</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneShare: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [30, 45], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Pop style={{left: 340, top: 260}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 60, color: '#fff'}}>Data viitoare:</div>
      </Pop>
      <SlideUp delay={10} style={{left: 360, top: 390}}>
        <div style={{position: 'relative', width: 300}}>
          <Btn size={34}>Mai târziu</Btn>
          <div style={{position: 'absolute', left: -10, top: '48%', width: 320 * strike, height: 10, background: RED, borderRadius: 5, transform: 'rotate(-8deg)'}} />
        </div>
      </SlideUp>
      <Pop delay={45} style={{left: 700, top: 385}}><Btn primary size={34}>Repornește</Btn></Pop>
      <Pop delay={60} style={{left: 740, top: 500}}><Check ok size={80} /></Pop>
      <Pop delay={70} style={{left: 380, top: 680}}><Label bg={ORANGE}>TRIMITE CLIPUL MAI DEPARTE</Label></Pop>
    </AbsoluteFill>
  );
};

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ai', C: SceneLater, pose: 'think'},
  {at: 'Azi', C: SceneToday, pose: 'stop'},
  {at: 'Pe', C: SceneCalendar, pose: 'point'},
  {at: 'iar', C: SceneExploited, pose: 'stop'},
  {at: 'Directoratul', C: SceneDNSC, pose: 'point'},
  {at: 'Acasă', C: SceneSteps, pose: 'point'},
  {at: 'În', C: SceneServers, pose: 'point'},
  {at: 'Ai', C: SceneWin10, pose: 'think'},
  {at: 'Trimite', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep03',
  ep: '// SECURITATE ONLINE · EP. 03',
  audio: 'ep03.wav',
  W: words,
  next: 'Urmărește pentru episodul 4',
  KEY: ['Windows?', 'AZI', 'Azi', 'decembrie,', 'grave,', 'atacuri', 'reale.', 'repede.', 'Setări,', 'Update,', 'repornești', 'internet.', 'suport?', 'nou.', 'târziu.'],
};
