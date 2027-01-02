import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Browser, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep14.words.json';

// Episode 14 (sfat atemporal, 2 ian. 2027): după sărbători apar reclame cu „reduceri de 80%” la magazine online false.
// Semne: site nou, poze furate, preț prea mic. Verifici firma (nume + cod fiscal), păreri de pe alte site-uri; plătești cu cardul sau ramburs, nu prin transfer către o persoană.

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});
const card: React.CSSProperties = {boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`};

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const SceneAd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 500, top: 230}}>
        <Phone w={400}>
          <div style={{position: 'absolute', top: 70, left: 24, ...txt(22, '#6b7280', 700)}}>Sponsorizat</div>
          <div style={{position: 'absolute', top: 110, left: 24, right: 24}}>
            <div style={{height: 250, borderRadius: 18, background: 'linear-gradient(160deg,#f4a261,#e76f51)', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 130}}>👟</div>
            <div style={{...txt(28), marginTop: 16}}>Lichidare de stoc!</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 8}}>
              <div style={{...txt(28, '#9ca3af', 700), textDecoration: 'line-through'}}>999 lei</div>
              <div style={txt(44, RED)}>199 lei</div>
            </div>
            <div style={{marginTop: 14, background: '#1877f2', color: '#fff', borderRadius: 12, padding: '10px 0', textAlign: 'center', ...txt(26, '#fff')}}>Cumpără acum</div>
          </div>
        </Phone>
      </SlideUp>
      <Pop delay={16} style={{left: 790, top: 190}}>
        <div style={{transform: `rotate(${12 + 6 * Math.sin(f / 4)}deg)`, background: RED, border: `6px solid ${INK}`, borderRadius: 999, width: 210, height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(50, '#fff')}}>-80%</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneFake: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 360, top: 250}}>
      <Browser url="reduceri-mari.shop" urlColor={RED} w={660}>
        <div style={txt(38)}>MAGAZINUL OFICIAL</div>
        <div style={{...txt(28, '#6b7280', 600), marginTop: 10}}>Totul la -80%. Doar azi!</div>
        <div style={{display: 'flex', gap: 14, marginTop: 20}}>
          {['👟', '🧥', '⌚'].map((e) => <div key={e} style={{flex: 1, height: 130, borderRadius: 16, background: '#fff', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70}}>{e}</div>)}
        </div>
      </Browser>
    </SlideUp>
    <Pop delay={26} style={{left: 400, top: 760}}>
      <div style={{transform: 'rotate(-3deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '10px 30px', ...txt(54, '#fff'), whiteSpace: 'nowrap'}}>MAGAZIN FALS</div>
    </Pop>
  </AbsoluteFill>
);

const SceneSigns: React.FC = () => {
  const items = [['🆕', 'Site făcut acum câteva zile'], ['📸', 'Poze furate de la alții'], ['💸', 'Preț prea mic']];
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// SEMNE DE ALARMĂ</Tag></Pop>
      {items.map(([e, l], i) => (
        <SlideUp key={l} delay={4 + i * 12} style={{left: 360, top: 300 + i * 190}}>
          <div style={{...card, width: 660, height: 160, padding: '0 28px', display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{fontSize: 80}}>{e}</div>
            <div style={txt(36)}>{l}</div>
          </div>
        </SlideUp>
      ))}
    </AbsoluteFill>
  );
};

const SceneCheck: React.FC = () => {
  const f = useCurrentFrame();
  const typed = 'Nume firmă + cod fiscal'.slice(0, Math.floor(interpolate(f, [8, 40], [0, 23], clamp)));
  return (
    <AbsoluteFill>
      <Pop style={{left: 350, top: 220}}><Tag>// VERIFICĂ FIRMA</Tag></Pop>
      <SlideUp delay={4} style={{left: 360, top: 300}}>
        <div style={{...card, width: 660, padding: 30, background: '#fff'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, border: `4px solid ${INK}`, borderRadius: 40, padding: '14px 24px'}}>
            <div style={{fontSize: 50}}>🔍</div>
            <div style={{...txt(29, INK, 700), fontFamily: MONO, whiteSpace: 'nowrap'}}>{typed}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
          </div>
        </div>
      </SlideUp>
      <Pop delay={44} style={{left: 360, top: 520}}>
        <div style={{...card, width: 660, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 24}}>
          <Check ok size={80} />
          <div style={txt(34)}>Firmă reală, cu adresă și telefon</div>
        </div>
      </Pop>
      <Pop delay={56} style={{left: 360, top: 720}}>
        <div style={{...card, width: 660, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 24}}>
          <Check ok={false} size={80} />
          <div style={txt(34)}>Nu găsești nimic? Nu cumpăra.</div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneReviews: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// PĂRERI</Tag></Pop>
    <SlideUp delay={4} style={{left: 360, top: 300}}>
      <div style={{...card, width: 660, padding: 28}}>
        <div style={txt(30, '#6b7280', 700)}>Pe site-ul magazinului</div>
        <div style={{...txt(56, '#f5b301'), marginTop: 6}}>★★★★★</div>
        <Label bg={RED} size={28}>POT FI INVENTATE</Label>
      </div>
    </SlideUp>
    <SlideUp delay={24} style={{left: 360, top: 600}}>
      <div style={{...card, width: 660, padding: 28, background: '#fff'}}>
        <div style={txt(30, '#6b7280', 700)}>Pe alte site-uri și grupuri</div>
        <div style={{...txt(34), marginTop: 10}}>„N-am primit nimic!” 😡</div>
        <div style={{marginTop: 12}}><Label bg={TEAL} size={28}>AICI AFLI ADEVĂRUL</Label></div>
      </div>
    </SlideUp>
  </AbsoluteFill>
);

const ScenePay: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// CUM PLĂTEȘTI</Tag></Pop>
    {[['💳', 'Cu cardul'], ['📦', 'Ramburs, la curier']].map(([e, l], i) => (
      <SlideUp key={l} delay={4 + i * 14} style={{left: 360, top: 300 + i * 210}}>
        <div style={{...card, width: 660, height: 180, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{fontSize: 90}}>{e}</div>
          <div style={{...txt(40), flex: 1}}>{l}</div>
          <Check ok size={80} />
        </div>
      </SlideUp>
    ))}
  </AbsoluteFill>
);

const SceneTransfer: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 350, top: 220}}><Tag>// NICIODATĂ</Tag></Pop>
    <SlideUp delay={4} style={{left: 360, top: 300}}>
      <div style={{...card, width: 660, padding: 30, background: '#fff'}}>
        <div style={txt(28, '#6b7280', 700)}>„Plata doar în avans”</div>
        <div style={{...txt(36), marginTop: 12}}>Transfer în contul lui Ion P.</div>
        <div style={{...txt(32, INK, 700), fontFamily: MONO, marginTop: 12}}>RO•• •••• •••• ••••</div>
      </div>
    </SlideUp>
    <Pop delay={18} style={{left: 900, top: 270}}><Check ok={false} size={110} /></Pop>
    <Pop delay={32} style={{left: 370, top: 640}}><Label bg={RED} size={36}>BANII NU SE MAI ÎNTORC</Label></Pop>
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
  {at: 'Ai', C: SceneAd, pose: 'think'},
  {at: 'Atenție', C: SceneFake, pose: 'stop'},
  {at: 'Escrocii', C: SceneSigns, pose: 'point'},
  {at: 'Verifică', C: SceneCheck, pose: 'point'},
  {at: 'citește', C: SceneReviews, pose: 'think'},
  {at: 'Plătește', C: ScenePay, pose: 'point'},
  {at: 'niciodată', C: SceneTransfer, pose: 'stop'},
  {at: 'Dă', C: SceneFollow, pose: 'idle'},
]);

export const META = {
  id: 'Ep14',
  ep: '// SECURITATE ONLINE · EP. 14',
  audio: 'ep14.wav',
  W: words,
  next: 'Urmărește pentru episodul 15',
  hook: 'Ai văzut reduceri de 80% pe Facebook?',
  KEY: ['80%?', 'fals!', 'furate', 'firma:', 'fiscal', 'păreri', 'cardul', 'ramburs,', 'transfer', 'follow,'],
};
