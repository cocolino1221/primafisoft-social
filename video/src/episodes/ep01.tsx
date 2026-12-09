import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {Pop, SlideUp, Phone, Bubble, Browser, Label, Person, Hacker, Check, ORANGE, TEAL, RED, INK, CARD, MONO, Wd, scenesFromAnchors} from '../lib';
import words from './ep01.words.json';

// ---------- scenes (local frame 0 = scene start) ----------
const SceneSMS: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 330, top: 230}}>
        <Phone w={420}>
          <div style={{position: 'absolute', top: 80, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter', fontWeight: 700, fontSize: 24, color: '#6b6f78'}}>Mesaje · acum</div>
          <Pop delay={10} style={{top: 140, left: 22, right: 22}}>
            <Bubble>
              Coletul dvs. nu a putut fi livrat. Actualizați adresa aici:
              <div style={{color: '#2563eb', textDecoration: 'underline', marginTop: 8, fontFamily: MONO, fontSize: 22}}>curier-livrare.info/ro</div>
            </Bubble>
          </Pop>
        </Phone>
      </SlideUp>
      <Pop delay={40} style={{left: 760, top: 200}}>
        <div style={{width: 110, height: 110, borderRadius: 60, background: '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: INK, transform: `rotate(${Math.sin(f / 6) * 8}deg)`}}>?</div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneStop: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 380, top: 420}}>
      <div style={{width: 420, height: 420, borderRadius: 60, background: RED, border: `8px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)', boxShadow: '0 30px 60px rgba(0,0,0,.4)'}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 120, color: '#fff', letterSpacing: -2}}>STOP</div>
      </div>
    </Pop>
  </AbsoluteFill>
);

const SceneMillion: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 70], [0, 1000000], {extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3)}));
  const cols = 9, rows = 6;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 150, color: ORANGE, letterSpacing: -4}}>{n.toLocaleString('ro-RO')}+</div>
      <div style={{position: 'absolute', top: 430, width: '100%', textAlign: 'center', fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>ROMÂNI · ACELAȘI SMS</div>
      {Array.from({length: cols * rows}).map((_, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        return (
          <Pop key={i} delay={i * 1.1} style={{left: 290 + c * 84, top: 540 + r * 118}}>
            <div style={{position: 'relative'}}>
              <Person s={0.8} c={i % 7 === 3 ? ORANGE : '#c9cbd1'} />
              <div style={{position: 'absolute', top: -8, left: 32, width: 22, height: 16, background: '#fff', border: `3px solid ${INK}`, borderRadius: 4}} />
            </div>
          </Pop>
        );
      })}
    </AbsoluteFill>
  );
};

const SceneFakeSite: React.FC = () => {
  const f = useCurrentFrame();
  const mag = interpolate(f, [45, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 330, top: 300}}>
        <Browser url="curier-livrare.info/ro" urlColor={mag > 0.5 ? RED : INK} w={680}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{background: ORANGE, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 34, padding: '8px 18px', borderRadius: 10, border: `3px solid ${INK}`}}>📦 CURIER</div>
            <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 26, color: INK}}>Urmărire colet</div>
          </div>
          <div style={{marginTop: 26, height: 22, width: '80%', background: '#d9d4c8', borderRadius: 8}} />
          <div style={{marginTop: 14, height: 22, width: '60%', background: '#d9d4c8', borderRadius: 8}} />
          <div style={{marginTop: 26, display: 'flex', gap: 16}}>
            {[0, 1, 2].map((i) => <div key={i} style={{flex: 1, height: 120, background: '#fff', border: `3px solid ${INK}`, borderRadius: 14}} />)}
          </div>
        </Browser>
      </SlideUp>
      <Pop delay={20} style={{left: 690, top: 230}}><Label bg={TEAL}>ARATĂ IDENTIC</Label></Pop>
      <div style={{position: 'absolute', left: 430, top: 300, transform: `scale(${mag})`, opacity: mag}}>
        <div style={{width: 460, height: 90, borderRadius: 50, border: `8px solid ${RED}`}} />
        <div style={{position: 'absolute', left: 470, top: -10}}><Check ok={false} size={100} /></div>
      </div>
      <Pop delay={60} style={{left: 600, top: 820}}><Label bg={RED}>NU E SITE-UL OFICIAL</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneFee: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > 45 ? 0.94 : 1;
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 330, top: 320}}>
        <Browser url="curier-livrare.info/plata" w={680}>
          <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 34, color: INK}}>Taxă de relivrare</div>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 96, color: INK, marginTop: 14, letterSpacing: -3}}>2,99 lei</div>
          <div style={{marginTop: 24, background: ORANGE, color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 36, textAlign: 'center', padding: '22px 0', borderRadius: 16, border: `4px solid ${INK}`, transform: `scale(${press})`}}>Plătește acum</div>
        </Browser>
      </SlideUp>
      <Pop delay={25} style={{left: 560, top: 230}}><Label>„doar o taxă mică”</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneCard: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [55, 95], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fields = ['Număr card', 'Data expirării', 'CVV'];
  return (
    <AbsoluteFill>
      <SlideUp style={{left: 300, top: 260}}>
        <Browser url="curier-livrare.info/plata" w={560}>
          {fields.map((t, i) => (
            <div key={t} style={{marginBottom: 18}}>
              <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 24, color: '#555', marginBottom: 6}}>{t}</div>
              <div style={{height: 56, background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, fontFamily: MONO, fontSize: 26, padding: '10px 14px', color: INK}}>
                {f > 15 + i * 12 ? ['4532 •••• •••• 1029', '08/29', '•••'][i] : ''}
              </div>
            </div>
          ))}
        </Browser>
      </SlideUp>
      {[0, 1, 2].map((i) => {
        const t = Math.max(0, Math.min(1, fly * 1.3 - i * 0.15));
        return (
          <div key={i} style={{position: 'absolute', left: 560 + t * 260, top: 400 + i * 110 + t * (420 - i * 110), opacity: t > 0 && t < 1 ? 1 : 0}}>
            <Label bg={RED} size={24}>{['4532 ••••', '08/29', 'CVV'][i]}</Label>
          </div>
        );
      })}
      <Pop delay={40} style={{left: 760, top: 800}}><Hacker s={1.05} /></Pop>
      <Pop delay={70} style={{left: 640, top: 1130}}><Label bg={RED}>DATELE CARDULUI TĂU</Label></Pop>
    </AbsoluteFill>
  );
};

const SceneRule: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [40, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Pop style={{left: 330, top: 250}}>
        <div style={{fontFamily: MONO, fontSize: 34, color: '#bdbdc7', letterSpacing: 4}}>// REGULA</div>
      </Pop>
      <SlideUp delay={8} style={{left: 330, top: 330}}>
        <div style={{width: 660, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 40, boxShadow: '0 30px 60px rgba(0,0,0,.45)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <Check ok={false} />
            <div style={{position: 'relative', fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.1}}>
              Plată din link<br />primit prin SMS
              <div style={{position: 'absolute', left: -6, top: '50%', height: 8, width: `${strike * 105}%`, background: RED, borderRadius: 4}} />
            </div>
          </div>
        </div>
      </SlideUp>
      <Pop delay={30} style={{left: 360, top: 720}}>
        <Phone w={300}>
          <div style={{position: 'absolute', top: 90, left: 18, right: 18}}><Bubble><span style={{fontSize: 20}}>Colet nelivrat… <u style={{color: '#2563eb'}}>link</u></span></Bubble></div>
        </Phone>
      </Pop>
      <Pop delay={55} style={{left: 560, top: 860}}><Check ok={false} size={140} /></Pop>
    </AbsoluteFill>
  );
};

const SceneOfficial: React.FC = () => (
  <AbsoluteFill>
    <SlideUp style={{left: 380, top: 260}}>
      <Phone w={400}>
        <div style={{position: 'absolute', top: 110, left: 0, right: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26, padding: '0 34px'}}>
          {['#c9cbd1', '#c9cbd1', ORANGE, '#c9cbd1', '#c9cbd1', '#c9cbd1'].map((c, i) => (
            <div key={i} style={{aspectRatio: '1', background: c, borderRadius: 24, border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>{i === 2 ? '📦' : ''}</div>
          ))}
        </div>
        <div style={{position: 'absolute', top: 330, left: 30, right: 30, background: '#fff', border: `3px solid ${INK}`, borderRadius: 18, padding: 18, fontFamily: 'Inter', fontWeight: 700, fontSize: 22, color: INK}}>Aplicația oficială<br /><span style={{color: TEAL}}>Coletul tău: în livrare</span></div>
      </Phone>
    </SlideUp>
    <Pop delay={25} style={{left: 760, top: 300}}><Check ok size={140} /></Pop>
    <Pop delay={35} style={{left: 640, top: 1080}}><Label bg={TEAL}>VERIFICI DOAR AICI</Label></Pop>
  </AbsoluteFill>
);

const SceneHelp: React.FC = () => (
  <AbsoluteFill>
    <Pop style={{left: 330, top: 270}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: '#fff'}}>Ai pățit-o?</div>
    </Pop>
    <SlideUp delay={30} style={{left: 330, top: 400}}>
      <div style={{width: 660, display: 'flex', alignItems: 'center', gap: 28, background: CARD, borderRadius: 30, border: `5px solid ${INK}`, padding: 30}}>
        <div style={{fontSize: 80}}>🏦</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: INK}}>Sună la bancă</div>
      </div>
    </SlideUp>
    <SlideUp delay={75} style={{left: 330, top: 600}}>
      <div style={{width: 660, display: 'flex', alignItems: 'center', gap: 28, background: ORANGE, borderRadius: 30, border: `5px solid ${INK}`, padding: 30}}>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 110, color: '#fff', letterSpacing: -3}}>1911</div>
        <div style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 32, color: '#fff', lineHeight: 1.2}}>Raportezi<br />la DNSC</div>
      </div>
    </SlideUp>
    <Pop delay={120} style={{left: 330, top: 860}}>
      <div style={{fontFamily: MONO, fontSize: 30, color: '#bdbdc7'}}>sau pnrisc.dnsc.ro</div>
    </Pop>
  </AbsoluteFill>
);

export const SCENES = scenesFromAnchors(words as Wd[], [
  {at: 'Ai', C: SceneSMS, pose: 'think'},
  {at: 'Stai', C: SceneStop, pose: 'stop'},
  {at: 'Peste', C: SceneMillion, pose: 'idle'},
  {at: 'Linkul', C: SceneFakeSite, pose: 'point'},
  {at: 'Acolo', C: SceneFee, pose: 'think'},
  {at: 'Dar', C: SceneCard, pose: 'stop'},
  {at: 'Regula', C: SceneRule, pose: 'point'},
  {at: 'Verifici', C: SceneOfficial, pose: 'point'},
  {at: 'Iar', C: SceneHelp, pose: 'idle'},
]);


export const META = {
  id: 'Ep01',
  ep: '// SECURITATE ONLINE · EP. 01',
  audio: 'ep01.wav',
  W: words,
  KEY: ['SMS', 'colet', 'milion', 'site', 'curierului.', 'taxă', 'cardului', 'Regula', 'nimic', 'link', 'oficială.', 'bancă', '1911.', 'SMS.', 'Stai', 'aplicația'],
};
