import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import data from '../data/ep06.json';
import {C, EN, KO, Chrome, Leo, SpeedBg, Watermark, ease, outline, pop, useBrandFonts} from '../components/brand';
import {Chevron, QuizCard, TYPE} from '../components/card';

const FPS = 30;
type Scene = (typeof data.scenes)[number] & Record<string, any>;
const SC = data.scenes as Scene[];
const LV: Record<string, {ko: string; en: string; col: string; range: string}> = {
  easy: {ko: '쉬움', en: 'EASY', col: C.lime, range: '1~5번'},
  normal: {ko: '보통', en: 'NORMAL', col: C.blue, range: '6~10번'},
  hard: {ko: '어려움', en: 'HARD', col: C.red, range: '11~15번'},
  expert: {ko: '전문가', en: 'EXPERT', col: C.gold, range: '16~20번'},
};
const NAMES = new Set(SC.flatMap((s) => [...(s.chain_ko || []), ...(s.chain_en || [])]));

// ---------- bilingual subtitle block (golden zone y=810~910) ----------
const hl = (text: string, col: string) => {
  const parts = text.split(/(\s+|[!?,.])/);
  return parts.map((p, i) => <span key={i} style={{color: NAMES.has(p.replace(/의$/, '')) ? col : undefined}}>{p}</span>);
};
const Subtitles: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const l = data.lines.find((x) => t >= x.start - 0.05 && t <= x.end + 0.3);
  if (!l || t >= SC[SC.length - 1].start) return null; // ending is visual-only (keeps buttons clear)
  const a = ease(f, Math.round(l.start * FPS) - 2, Math.round(l.start * FPS) + 4);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 810, height: 100, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div style={{background: 'rgba(21,36,73,.92)', borderRadius: 22, padding: '8px 34px', maxWidth: 1640, textAlign: 'center', border: '2px solid rgba(255,255,255,.12)'}}>
        <div style={{fontFamily: KO, fontSize: 44, color: C.white, lineHeight: 1.12, whiteSpace: 'nowrap'}}>{hl(l.ko, C.gold)}</div>
        <div style={{fontFamily: EN, fontSize: 25, color: '#C9D6FF', lineHeight: 1.3, whiteSpace: 'nowrap'}}>{hl(l.en, C.lime)}</div>
      </div>
    </div>
  );
};

// ---------- progress pips (accurate counter of 20 questions) ----------
const Progress: React.FC<{done: number; current?: number}> = ({done, current}) => (
  <div style={{position: 'absolute', top: 52, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 10}}>
    {SC.filter((s) => s.kind === 'question').map((s) => {
      const on = s.n <= done, cur = s.n === current;
      return <div key={s.n} style={{width: cur ? 34 : 22, height: 22, borderRadius: 11, background: on ? LV[s.level].col : 'rgba(255,255,255,.18)',
        border: cur ? `3px solid ${C.white}` : 'none', boxSizing: 'border-box'}} />;
    })}
  </div>
);

// ---------- scenes ----------
const Intro: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const qs = SC.filter((x) => x.kind === 'question');
  const idx = Math.floor(f / 7) % 5, pick = qs[[0, 5, 10, 15, 19][idx]];
  const flip = f > 48; // cycling first forms, then the mystery card
  const sc = pop(f, 0, 10);
  return (
    <AbsoluteFill>
      <SpeedBg tint={flip ? '#1f6f4a' : TYPE[pick.type].c1} />
      <div style={{position: 'absolute', left: 185, top: 150, transform: `scale(${sc}) rotate(${flip ? 0 : (idx - 2) * 2}deg)`}}>
        {flip ? <QuizCard w={450} type="dragon" nameKo="" nameEn="" label="EASY TO EXPERT" mystery glow={0.6} />
          : <QuizCard w={450} type={pick.type} nameKo={pick.chain_ko[0]} nameEn={pick.chain_en[0]} label="FIRST FORM" />}
      </div>
      <Watermark x={470} y={700} />
      <div style={{position: 'absolute', left: 760, top: 170, width: 640}}>
        <div style={{fontFamily: KO, fontSize: 74, color: C.white, lineHeight: 1.1, transform: `scale(${pop(f, 3, 10)})`, transformOrigin: 'left', ...outline(10)}}>첫 모습만 보고</div>
        <div style={{fontFamily: KO, fontSize: 96, color: C.gold, lineHeight: 1.15, transform: `scale(${pop(f, 8, 10)})`, transformOrigin: 'left', ...outline(12)}}>최종 진화형<br />맞히기!</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 34, opacity: ease(f, 60, 72)}}>
          <div style={{background: C.lime, color: C.navy, fontFamily: KO, fontSize: 64, padding: '6px 26px', borderRadius: 20, transform: 'rotate(-3deg)'}}>20문제</div>
          <div style={{fontFamily: EN, fontSize: 34, color: C.white}}>EASY</div><Chevron /><div style={{fontFamily: EN, fontSize: 34, color: C.gold}}>EXPERT</div>
        </div>
      </div>
      <Leo bottom={290} height={560} bounceAt={50} />
    </AbsoluteFill>
  );
};

const Level: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame(), lv = LV[s.level];
  return (
    <AbsoluteFill>
      <SpeedBg tint={lv.col} cx={960} cy={420} strength={0.3} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', transform: `scale(${pop(f, 0, 10)})`}}>
        <div style={{fontFamily: EN, fontSize: 200, color: lv.col, lineHeight: 1, ...outline(14)}}>{lv.en}</div>
        <div style={{fontFamily: KO, fontSize: 110, color: C.white, marginTop: 10, ...outline(12)}}>{lv.ko}</div>
        <div style={{fontFamily: KO, fontSize: 52, color: C.navy, background: lv.col, display: 'inline-block', padding: '6px 30px', borderRadius: 18, marginTop: 18}}>{lv.range}</div>
      </div>
    </AbsoluteFill>
  );
};

const Question: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const t = f / FPS + s.start;
  const [c0, c1] = s.countdown;
  const rv = Math.round((s.reveal - s.start) * FPS); // reveal frame (local)
  const revealed = f >= rv;
  const lv = LV[s.level], col = TYPE[s.type];
  const fin = s.chain_ko.length - 1;
  // card flip around reveal
  const fl = interpolate(f, [rv - 6, rv + 6], [0, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const showBack = fl > 90;
  const inA = ease(f, 0, 10);
  const remain = Math.max(0, c1 - t), cdOn = t >= c0 && t < c1;
  const ringP = cdOn ? (c1 - t) / 5 : 0;
  const R = 104, circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <SpeedBg tint={revealed ? col.c1 : '#24356b'} />
      <Progress done={revealed ? s.n : s.n - 1} current={s.n} />
      {/* left stage: card x=185~635, y=150~780 */}
      <div style={{position: 'absolute', left: 185, top: 150, transform: `translateX(${(1 - inA) * -120}px) perspective(1400px) rotateY(${showBack ? fl - 180 : fl}deg)`, opacity: inA}}>
        {showBack
          ? <QuizCard w={450} type={s.type} nameKo={s.chain_ko[fin]} nameEn={s.chain_en[fin]} label="FINAL FORM" glow={ease(f, rv, rv + 12)} />
          : <QuizCard w={450} type={s.type} nameKo={s.chain_ko[0]} nameEn={s.chain_en[0]} label="FIRST FORM" />}
      </div>
      <Watermark x={455} y={712} />
      {/* right panel: x=760~1400 */}
      <div style={{position: 'absolute', left: 760, top: 150, width: 640}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{background: lv.col, color: C.navy, fontFamily: EN, fontSize: 30, padding: '6px 20px', borderRadius: 14}}>{lv.en}</div>
          <div style={{fontFamily: EN, fontSize: 34, color: C.white}}>Q{s.n} <span style={{color: 'rgba(255,255,255,.55)'}}>/ 20</span></div>
        </div>
        <div style={{marginTop: 22, opacity: ease(f, 4, 12)}}>
          <div style={{fontFamily: KO, fontSize: 88, color: C.gold, lineHeight: 1.05, ...outline(10)}}>{s.chain_ko[0]}의</div>
          <div style={{fontFamily: KO, fontSize: 66, color: C.white, lineHeight: 1.15, ...outline(9)}}>최종 진화형은?</div>
          <div style={{fontFamily: EN, fontSize: 26, color: '#C9D6FF', marginTop: 6}}>{s.chain_en[0]}'s final evolution?</div>
        </div>
      </div>
      {/* countdown ring / answer: centre (1080, 640) */}
      {!revealed && (
        <div style={{position: 'absolute', left: 960, top: 520, width: 240, height: 240, opacity: ease(f, Math.round((c0 - s.start) * FPS) - 6, Math.round((c0 - s.start) * FPS))}}>
          <svg width={240} height={240} style={{position: 'absolute'}}>
            <circle cx={120} cy={120} r={R} fill="rgba(21,36,73,.85)" stroke="rgba(255,255,255,.15)" strokeWidth={16} />
            <circle cx={120} cy={120} r={R} fill="none" stroke={C.lime} strokeWidth={16} strokeLinecap="round"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - ringP)} transform="rotate(-90 120 120)" />
          </svg>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: EN, fontSize: 110, color: C.white}}>
            {cdOn ? Math.ceil(remain) : 5}</div>
        </div>
      )}
      {revealed && (
        <div style={{position: 'absolute', left: 760, top: 510, width: 640, transform: `scale(${pop(f, rv, 10)})`, transformOrigin: 'left center'}}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <div style={{background: C.lime, color: C.navy, fontFamily: KO, fontSize: 40, padding: '2px 18px', borderRadius: 12}}>정답</div>
            <div style={{fontFamily: KO, fontSize: s.chain_ko[fin].length > 4 ? 84 : 96, color: C.gold, ...outline(10)}}>{s.chain_ko[fin]}</div>
          </div>
          <div style={{fontFamily: EN, fontSize: 34, color: C.white, marginTop: 2}}>{s.chain_en[fin]}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 18, opacity: ease(f, rv + 10, rv + 20)}}>
            {s.chain_ko.map((n: string, i: number) => (
              <React.Fragment key={i}>
                {i > 0 && <Chevron size={24} />}
                <div style={{fontFamily: KO, fontSize: 30, color: i === fin ? C.navy : C.white, background: i === fin ? C.gold : 'rgba(255,255,255,.14)', padding: '4px 14px', borderRadius: 12}}>{n}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      <Leo bottom={290} height={560} bounceAt={rv} />
    </AbsoluteFill>
  );
};

const Outro: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const cols = [C.white, C.blue, C.lime, C.red, C.gold];
  return (
    <AbsoluteFill>
      <SpeedBg tint="#3a2a8a" />
      <Progress done={20} />
      <div style={{position: 'absolute', left: 130, top: 140, fontFamily: KO, fontSize: 62, color: C.white, ...outline(9)}}>내 점수는?</div>
      <div style={{position: 'absolute', left: 130, top: 230, width: 760}}>
        {s.scores.map((r: string[], i: number) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 14, opacity: ease(f, 20 + i * 10, 30 + i * 10), transform: `translateX(${(1 - ease(f, 20 + i * 10, 30 + i * 10)) * -60}px)`}}>
            <div style={{width: 150, textAlign: 'center', background: cols[i], color: C.navy, fontFamily: EN, fontSize: 38, borderRadius: 14, padding: '6px 0'}}>{r[0]}</div>
            <div style={{fontFamily: KO, fontSize: 50, color: C.white}}>{r[1]}</div>
            <div style={{fontFamily: EN, fontSize: 24, color: '#C9D6FF'}}>{r[2]}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 930, top: 300, width: 470, padding: 26, borderRadius: 24, background: 'rgba(21,36,73,.9)', border: `4px solid ${C.lime}`,
        opacity: ease(f, 90, 105), transform: `scale(${0.9 + 0.1 * ease(f, 90, 105)})`}}>
        <div style={{fontFamily: EN, fontSize: 26, color: C.lime}}>NEXT EPISODE</div>
        <div style={{fontFamily: KO, fontSize: 30, color: C.white, marginTop: 6}}>다음 편</div>
        <div style={{fontFamily: KO, fontSize: 52, color: C.gold, lineHeight: 1.15, marginTop: 6}}>{s.next_ko}</div>
        <div style={{fontFamily: EN, fontSize: 22, color: '#C9D6FF', marginTop: 8}}>{s.next_en}</div>
      </div>
      <Leo bottom={290} height={560} bounceAt={10} />
    </AbsoluteFill>
  );
};

// Signature magazine-cover ending (16:9). Like -> 구독중 ✓ -> 알림 설정! -> 오빤 레오빠 스타일!
const Thumb: React.FC<{on: boolean}> = ({on}) => (
  <svg width={34} height={34} viewBox="0 0 24 24"><path d="M2 10h4v12H2z M8 22h10.5c1 0 1.8-.7 2-1.6l1.4-7c.3-1.3-.7-2.4-2-2.4H14l.9-4.4c.2-1.1-.6-2.1-1.7-2.1L8 10v12z" fill={on ? C.navy : C.white} /></svg>
);
const Bell: React.FC = () => (
  <svg width={30} height={30} viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.4-2h-4.8A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3a1.5 1.5 0 0 0-3 0v1.2A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" fill={C.lime} /></svg>
);
const Check: React.FC = () => (
  <svg width={26} height={26} viewBox="0 0 24 24"><path d="M4 12.5 L10 18 L20 6" fill="none" stroke={C.white} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const End: React.FC<{s: Scene}> = ({s}) => {
  const f = useCurrentFrame();
  const like = f >= 21, sub = f >= 42, bell = f >= 63, badge = f >= 78;
  const zoom = 1 + ease(f, 0, 150) * 0.02;
  return (
    <AbsoluteFill style={{background: C.ink}}>
      {/* channel-owned magazine cover art, re-laid out wide: cream x0~1010 + lime divider + red panel with Leo (scripts/build_end_bg.py) */}
      <Img src={staticFile('assets/common/end-bg.png')} style={{position: 'absolute', inset: 0, width: 1920, height: 1080, transform: `scale(${zoom})`, transformOrigin: '1480px 430px'}} />
      <div style={{position: 'absolute', right: 60, top: 56, fontFamily: EN, fontSize: 30, color: C.white, letterSpacing: 2}}>@leoppa_kr</div>
      {/* cover headline, top-left of the cream panel */}
      <div style={{position: 'absolute', left: 118, top: 92, opacity: ease(f, 0, 10)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{background: C.mag, color: C.white, fontFamily: EN, fontSize: 22, letterSpacing: 3, padding: '5px 14px'}}>COVER STORY</div>
          <div style={{fontFamily: EN, fontSize: 22, color: '#6b6b6b', letterSpacing: 3}}>EP06 POKÉMON QUIZ</div>
        </div>
        <div style={{fontFamily: KO, fontSize: 72, color: C.ink, lineHeight: 1.05, marginTop: 16}}>진화 퀴즈 <span style={{color: C.mag}}>20문제</span>, 끝까지 완주!</div>
        <div style={{display: 'flex', gap: 12, marginTop: 18}}>
          {[['EASY', C.lime, C.ink], ['NORMAL', C.blue, C.white], ['HARD', C.gold, C.ink], ['EXPERT', C.red, C.white]].map(([t, bg, fg], i) => (
            <div key={t} style={{background: bg, color: fg, fontFamily: EN, fontSize: 22, letterSpacing: 2, padding: '6px 16px', borderRadius: 8, transform: `scale(${pop(f, 4 + i * 3, 8)})`}}>{t}</div>))}
        </div>
      </div>
      {/* stat block, right of the logo */}
      <div style={{position: 'absolute', left: 700, top: 430, width: 260, textAlign: 'center', opacity: ease(f, 8, 18)}}>
        <div style={{fontFamily: EN, fontSize: 180, color: C.mag, lineHeight: 0.9}}>20</div>
        <div style={{fontFamily: EN, fontSize: 26, color: C.ink, letterSpacing: 6, marginTop: 8}}>QUESTIONS</div>
        <div style={{height: 4, width: 90, background: C.lime, margin: '14px auto'}} />
        <div style={{fontFamily: EN, fontSize: 22, color: '#6b6b6b', letterSpacing: 5}}>4 LEVELS</div>
      </div>
      {/* like / subscribe / bell row, spread across the cream panel */}
      <div style={{position: 'absolute', left: 118, top: 742, display: 'flex', gap: 24}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: 250, height: 72, background: like ? C.lime : C.ink, color: like ? C.navy : C.white, fontFamily: KO, fontSize: 36, borderRadius: 40, transform: `scale(${like ? pop(f, 21, 8) : 1})`}}><Thumb on={like} />좋아요</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: 250, height: 72, background: sub ? C.ink : C.red, color: C.white, fontFamily: KO, fontSize: 36, borderRadius: 40, transform: `scale(${sub ? pop(f, 42, 8) : 1})`}}>
          {sub ? <><Bell />구독중<Check /></> : '구독'}</div>
      </div>
      {like && <div style={{position: 'absolute', left: 92, top: 718, transform: `rotate(-10deg) scale(${pop(f, 21, 8)})`, background: C.gold, color: C.ink, fontFamily: KO, fontSize: 34, padding: '2px 14px', borderRadius: 10}}>꾹!</div>}
      {bell && <div style={{position: 'absolute', left: 690, top: 752, transform: `rotate(3deg) scale(${pop(f, 63, 8)})`, background: C.ink, color: C.lime, fontFamily: KO, fontSize: 36, padding: '4px 22px', borderRadius: 10}}>알림 설정!</div>}
      {/* barcode bar: starts at y=862, all content above the y=950 UI line, black fill to the bottom */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 862, bottom: 0, background: C.ink, borderTop: `4px solid ${C.lime}`}}>
        <div style={{position: 'absolute', left: 110, top: 12, width: 200, height: 66, background: C.cream, padding: '6px 10px', boxSizing: 'border-box'}}>
          <svg width={180} height={54}>{Array.from({length: 34}, (_, i) => <rect key={i} x={i * 5.2} y={0} width={[1, 2, 3, 1, 2][i % 5] * 1.1} height={54} fill={C.ink} />)}</svg>
        </div>
        <div style={{position: 'absolute', left: 350, top: 10, fontFamily: KO, fontSize: 40, color: C.white}}>좋아요, 구독 꾹꾹!</div>
        <div style={{position: 'absolute', left: 352, top: 58, fontFamily: EN, fontSize: 20, color: C.lime, letterSpacing: 4}}>@leoppa_kr   YOUTUBE   SEOUL</div>
        {badge && <div style={{position: 'absolute', right: 60, top: 8, transform: `rotate(-2deg) scale(${pop(f, 78, 10)})`, transformOrigin: 'right center', background: C.lime, color: C.ink, fontFamily: KO, fontSize: 50, padding: '2px 28px', borderRadius: 12}}>오빤 레오빠 스타일!</div>}
        <div style={{position: 'absolute', left: 860, top: 14, fontFamily: EN, fontSize: 30, color: C.lime, letterSpacing: 3}}>LIKE &amp; SUBSCRIBE!</div>
        <div style={{position: 'absolute', left: 862, top: 56, fontFamily: EN, fontSize: 18, color: '#9a9a9a', letterSpacing: 4}}>© 2026 LEOPPA</div>
      </div>
    </AbsoluteFill>
  );
};

const R: Record<string, React.FC<{s: Scene}>> = {intro: Intro, level: Level, question: Question, outro: Outro, end: End};

export const EP06: React.FC = () => {
  useBrandFonts();
  return (
    <AbsoluteFill style={{background: C.navy}}>
      {SC.map((s) => {
        const Comp = R[s.kind];
        return <Sequence key={s.scene_id} from={s.start_frame} durationInFrames={s.duration_frames} name={s.scene_id}><Comp s={s} /></Sequence>;
      })}
      <Sequence from={0} durationInFrames={SC[SC.length - 1].start_frame}><Chrome /></Sequence>
      <Subtitles />
      <Audio src={staticFile('audio/ep06_mix.wav')} />
    </AbsoluteFill>
  );
};
