import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Label, Phone, Bubble, Hacker, Person, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep05.words.json';

// Episode 5: voci clonate cu AI și „parola de familie” (avertizare DNSC, 15-16 dec. 2026)

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const txt = (size: number, color = INK, weight = 800): React.CSSProperties => ({fontFamily: 'Inter', fontWeight: weight, fontSize: size, color, lineHeight: 1.2});

const Tag: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4, whiteSpace: 'nowrap'}}>{children}</div>
);

const Wave: React.FC<{color: string; n?: number; h?: number; seed?: number}> = ({color, n = 15, h = 80, seed = 0}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 7, height: h}}>
      {Array.from({length: n}).map((_, i) => (
        <div key={i} style={{width: 9, borderRadius: 5, background: color, height: h * (0.2 + 0.75 * Math.abs(Math.sin(i * 1.7 + seed + f / 6) * Math.cos(i * 0.6 + f / 11)))}} />
      ))}
    </div>
  );
};

const CallPhone: React.FC = () => {
  const f = useCurrentFrame();
  const ring = 1 + 0.08 * Math.sin(f / 3);
  return (
    <Phone w={360}>
      <div style={{position: 'absolute', inset: 0, background: '#23303f'}} />
      <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', ...txt(26, '#b9c4d0', 500)}}>Apel primit</div>
      <div style={{position: 'absolute', top: 135, left: 89, width: 150, height: 150, borderRadius: 75, background: ORANGE, border: `5px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84, transform: `scale(${ring})`}}>👦</div>
      <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', ...txt(42, '#fff')}}>Copilul meu</div>
      <div style={{position: 'absolute', top: 385, width: '100%', display: 'flex', justifyContent: 'center'}}><Wave color="#8fb7ff" n={11} h={60} /></div>
      <div style={{position: 'absolute', bottom: 50, width: '100%', display: 'flex', justifyContent: 'center', gap: 60}}>
        {[RED, TEAL].map((c) => <div key={c} style={{width: 88, height: 88, borderRadius: 44, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={46} height={46} viewBox="0 0 24 24" style={{transform: c === RED ? 'rotate(135deg)' : undefined}}><path fill="#fff" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .700-.2 1z" /></svg>
        </div>)}
      </div>
    </Phone>
  );
};

const SceneCall: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 500, top: 200}}><div style={{transform: 'scale(.86)', transformOrigin: 'top center'}}><CallPhone /></div></SlideUp>
    <Pop delay={48} style={{left: 600, top: 822}}><div style={{width: 400}}><Bubble><div style={txt(34)}>„Am nevoie de bani! Repede!”</div></Bubble></div></Pop>
  </AbsoluteFill>
);

const SceneDoubt: React.FC = () => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 500, top: 200, transform: 'scale(.86)', transformOrigin: 'top center'}}><CallPhone /></div>
    <Pop delay={4} style={{left: 440, top: 385}}><div style={{transform: 'rotate(-7deg)', background: RED, border: `6px solid ${INK}`, borderRadius: 20, padding: '14px 34px', ...txt(76, '#fff'), whiteSpace: 'nowrap'}}>STAI PUȚIN!</div></Pop>
    <Pop delay={40} style={{left: 545, top: 825}}><Label bg={ORANGE} size={40}>E CHIAR EL?</Label></Pop>
  </AbsoluteFill>
);

const SceneWarning: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// AVERTIZARE DNSC</Tag></Pop>
    <SlideUp delay={4} style={{left: 340, top: 310}}>
      <div style={{width: 660, boxSizing: 'border-box', background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 40, display: 'flex', alignItems: 'center', gap: 34}}>
        <svg width={170} height={200} viewBox="0 0 170 200"><path d="M85 8 L160 36 V100 Q160 162 85 192 Q10 162 10 100 V36 Z" fill={TEAL} stroke={INK} strokeWidth="8" strokeLinejoin="round" /><rect x="77" y="52" width="17" height="66" rx="8" fill="#fff" /><circle cx="85" cy="142" r="11" fill="#fff" /></svg>
        <div><div style={txt(42)}>Directoratul de Securitate Cibernetică</div></div>
      </div>
    </SlideUp>
    <Pop delay={42} style={{left: 350, top: 650}}><Label bg={RED} size={36}>ATENȚIE LA APELURI</Label></Pop>
  </AbsoluteFill>
);

const VoiceCard: React.FC<{icon: string; t: string; color: string; seed: number}> = ({icon, t, color, seed}) => (
  <div style={{width: 650, height: 170, boxSizing: 'border-box', background: CARD, borderRadius: 26, border: `5px solid ${INK}`, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 28}}>
    <div style={{fontSize: 84}}>{icon}</div>
    <div><div style={{...txt(34), whiteSpace: 'nowrap'}}>{t}</div><div style={{marginTop: 10}}><Wave color={color} n={24} h={64} seed={seed} /></div></div>
  </div>
);

const SceneClone: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SlideUp delay={6} style={{left: 340, top: 220}}><VoiceCard icon="👦" t="Vocea adevărată" color={TEAL} seed={0} /></SlideUp>
      <Pop delay={30} style={{left: 590, top: 415}}>
        <div style={{width: 150, height: 130, background: '#3b6cf6', border: `5px solid ${INK}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(70, '#fff'), transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>AI</div>
      </Pop>
      <SlideUp delay={56} style={{left: 340, top: 570}}><VoiceCard icon="🤖" t="Copia făcută de escroci" color={RED} seed={0} /></SlideUp>
      <Pop delay={80} style={{left: 350, top: 770}}><Label bg={RED} size={32}>SUNĂ APROAPE LA FEL</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneUrgent: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 300}}><Hacker s={1.2} /></Pop>
    <SlideUp delay={10} style={{left: 620, top: 260}}><div style={{width: 380}}><Bubble><div style={txt(36)}>„Am avut un accident!”</div></Bubble></div></SlideUp>
    <SlideUp delay={44} style={{left: 620, top: 440}}><div style={{width: 380}}><Bubble><div style={txt(36, RED)}>„Trimite bani acum!”</div></Bubble></div></SlideUp>
    <Pop delay={60} style={{left: 440, top: 710}}><Label bg={RED} size={36}>GRABA E CAPCANA</Label></Pop>
  </AbsoluteFill>
);

const ScenePassword: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(6, Math.floor((f - 34) / 4)));
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 400, top: 210}}>
        <svg width={520} height={470} viewBox="0 0 520 470">
          <path d="M60 220 V450 H460 V220" fill={CARD} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
          <path d="M20 235 L260 30 L500 235 Z" fill={ORANGE} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
          <rect x="100" y="290" width="320" height="100" rx="22" fill="#fff" stroke={INK} strokeWidth="8" />
          {Array.from({length: n}).map((_, i) => <circle key={i} cx={145 + i * 46} cy="340" r="14" fill={INK} />)}
          <rect x="232" y="150" width="56" height="46" rx="8" fill={INK} /><path d="M243 150 v-16 a17 17 0 0 1 34 0 v16" fill="none" stroke={INK} strokeWidth="9" />
        </svg>
      </SlideUp>
      <Pop delay={34} style={{left: 415, top: 710}}><Label bg={TEAL} size={44}>PAROLA DE FAMILIE</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneSecret: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// ALEGEȚI ÎMPREUNĂ</Tag></Pop>
    <SlideUp delay={4} style={{left: 340, top: 300}}>
      <div style={{width: 660, height: 230, boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px'}}>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 8}}><Person c={ORANGE} s={1.4} /><Person c={TEAL} s={1.4} /><Person c="#8fb7ff" s={1} /></div>
        <div style={{...txt(44), textAlign: 'center'}}>Un cuvânt<br />secret 🤫</div>
      </div>
    </SlideUp>
    <SlideUp delay={50} style={{left: 340, top: 570}}>
      <div style={{width: 660, height: 130, boxSizing: 'border-box', background: CARD, borderRadius: 28, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px'}}>
        <Check ok={false} size={76} /><div style={txt(42)}>Nu apare pe internet</div>
      </div>
    </SlideUp>
    <Pop delay={72} style={{left: 350, top: 740}}><Label bg={RED} size={27}>NU ZIUA DE NAȘTERE, NU CÂINELE</Label></Pop>
  </AbsoluteFill>
);

const SceneAsk: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>// SUNĂ CIUDAT?</Tag></Pop>
    <SlideUp delay={14} style={{left: 560, top: 300}}><div style={{width: 440}}><Bubble><div style={txt(46)}>Care e parola noastră?</div></Bubble></div></SlideUp>
    <SlideUp delay={36} style={{left: 340, top: 500}}><div style={{width: 400}}><Bubble><div style={txt(46, RED)}>„Ăăă… ce parolă?”</div></Bubble></div></SlideUp>
    <Pop delay={44} style={{left: 790, top: 530}}><Check ok={false} size={120} /></Pop>
  </AbsoluteFill>
);

const Steps: React.FC<{tag: string; steps: {d: number; t: string; c: string}[]; label: string; ld: number}> = ({tag, steps, label, ld}) => (
  <AbsoluteFill>
    <Pop style={{left: 340, top: 220}}><Tag>{tag}</Tag></Pop>
    {steps.map((s, i) => (
      <SlideUp key={i} delay={s.d} style={{left: 340, top: 310 + i * 160}}>
        <div style={{width: 660, height: 134, boxSizing: 'border-box', background: CARD, borderRadius: 26, border: `5px solid ${INK}`, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 78, height: 78, flexShrink: 0, borderRadius: 40, background: s.c, border: `4px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(40, '#fff')}}>{i + 1}</div>
          <div style={txt(42)}>{s.t}</div>
        </div>
      </SlideUp>
    ))}
    <Pop delay={ld} style={{left: 350, top: 310 + steps.length * 160 + 20}}><Label bg={TEAL} size={32}>{label}</Label></Pop>
  </AbsoluteFill>
);

const SceneBack: React.FC = () => <Steps tag="// VERIFICI TU" label="NUMĂRUL DIN AGENDA TA" ld={60} steps={[{d: 8, t: 'Închizi apelul', c: RED}, {d: 34, t: 'Îl suni tu înapoi', c: TEAL}]} />;
const SceneHelp: React.FC = () => <Steps tag="// AI TRIMIS BANI?" label="1911 = DNSC" ld={86} steps={[{d: 34, t: 'Suni imediat la bancă', c: ORANGE}, {d: 62, t: 'Raportezi la 1911', c: TEAL}]} />;

const SceneShare: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 430, top: 320}}><div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}><Person c={ORANGE} s={2.1} /><Person c={TEAL} s={2.1} /><Person c="#8fb7ff" s={1.5} /><div style={{fontSize: 130, lineHeight: 1.2}}>🔑</div></div></Pop>
    <Pop delay={12} style={{left: 440, top: 620}}><Label bg={ORANGE} size={38}>STABILIȚI-O AZI</Label></Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Te', C: SceneCall, pose: 'think'},
  {at: 'Stai', C: SceneDoubt, pose: 'stop'},
  {at: 'Directoratul', C: SceneWarning, pose: 'point'},
  {at: 'escrocii', C: SceneClone, pose: 'think'},
  {at: 'Apoi', C: SceneUrgent, pose: 'stop'},
  {at: 'Soluția', C: ScenePassword, pose: 'point'},
  {at: 'Alegeți', C: SceneSecret, pose: 'point'},
  {at: 'Sună', C: SceneAsk, pose: 'think'},
  {at: 'Apoi', C: SceneBack, pose: 'point'},
  {at: 'Ai', C: SceneHelp, pose: 'point'},
  {at: 'Stabiliți', C: SceneShare, pose: 'idle'},
]);

export const META = {
  id: 'Ep05',
  ep: '// SECURITATE ONLINE · EP. 05',
  audio: 'ep05.wav',
  W: words,
  next: 'Urmărește pentru episodul 6',
  KEY: ['bani?', 'puțin!', 'clona', 'vocea', 'artificială.', 'urgență', 'parolă', 'familie.', 'secret,', 'parola.', 'închizi', 'tu,', 'bancă', '1911.', 'azi!'],
};
