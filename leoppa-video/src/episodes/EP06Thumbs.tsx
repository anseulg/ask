import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, EN, KO, SpeedBg, Watermark, outline, useBrandFonts} from '../components/brand';
import {Chevron, QuizCard} from '../components/card';

// 1280x720 thumbnail frame: neon lime/gold border, round logo (no box) top-left, keyword badge top-right.
const Frame: React.FC<{children: React.ReactNode; tint: string}> = ({children, tint}) => {
  useBrandFonts();
  return (
    <AbsoluteFill>
      <SpeedBg tint={tint} cx={470} cy={330} w={1280} h={720} strength={0.32} />
      {children}
      <Img src={staticFile('assets/common/leoppa-logo.jpg')} style={{position: 'absolute', left: 30, top: 26, width: 104, height: 104, borderRadius: '50%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', right: 34, top: 34, background: C.navy, color: C.lime, fontFamily: EN, fontSize: 28, padding: '8px 20px', borderRadius: 14, border: `3px solid ${C.lime}`}}>POKÉMON QUIZ</div>
      <div style={{position: 'absolute', inset: 0, border: '14px solid transparent', borderRadius: 18,
        background: `linear-gradient(135deg, ${C.lime}, ${C.gold}, ${C.lime}) border-box`,
        WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude'}} />
    </AbsoluteFill>
  );
};

const LeoImg: React.FC<{right: number; top: number; h: number}> = ({right, top, h}) => (
  <Img src={staticFile('assets/common/leo-3d.png')} style={{position: 'absolute', right, top, height: h, filter: 'drop-shadow(0 14px 24px rgba(0,0,0,.5))'}} />
);

// A: mission / comparison (first form vs mystery final form)
export const ThumbA: React.FC = () => (
  <Frame tint="#FF5A1F">
    <div style={{position: 'absolute', left: 110, top: 128}}><QuizCard w={290} type="fire" nameKo="파이리" nameEn="Charmander" label="FIRST FORM" /></div>
    <div style={{position: 'absolute', left: 410, top: 300}}><Chevron size={80} color={C.gold} /></div>
    <div style={{position: 'absolute', left: 500, top: 128, transform: 'rotate(3deg)'}}><QuizCard w={290} type="dragon" nameKo="" nameEn="" label="FINAL FORM" mystery glow={0.8} /></div>
    <Watermark x={560} y={500} size={24} />
    <LeoImg right={40} top={230} h={400} />
    <div style={{position: 'absolute', right: 70, top: 150, background: C.lime, color: C.navy, fontFamily: KO, fontSize: 58, padding: '4px 22px', borderRadius: 16, transform: 'rotate(-5deg)'}}>20문제!</div>
    <div style={{position: 'absolute', left: 0, width: 880, top: 560, textAlign: 'center', fontFamily: KO, fontSize: 96, color: C.gold, ...outline(12)}}>최종 진화는?</div>
  </Frame>
);

// B: curiosity (one giant mystery card + level ladder)
export const ThumbB: React.FC = () => (
  <Frame tint="#176BFF">
    <div style={{position: 'absolute', left: 300, top: 110, transform: 'rotate(-3deg)'}}><QuizCard w={330} type="dragon" nameKo="" nameEn="" label="EASY TO EXPERT" mystery glow={1} /></div>
    <Watermark x={420} y={545} size={24} />
    <div style={{position: 'absolute', left: 60, top: 170, display: 'flex', flexDirection: 'column', gap: 14}}>
      {[['EASY', C.lime], ['NORMAL', C.blue], ['HARD', C.red], ['EXPERT', C.gold]].map(([t, c]) => (
        <div key={t} style={{background: c, color: C.navy, fontFamily: EN, fontSize: 26, padding: '6px 16px', borderRadius: 12, textAlign: 'center', border: `3px solid ${C.navy}`}}>{t}</div>
      ))}
    </div>
    <LeoImg right={40} top={230} h={400} />
    <div style={{position: 'absolute', right: 60, top: 150, background: C.gold, color: C.navy, fontFamily: KO, fontSize: 58, padding: '4px 22px', borderRadius: 16, transform: 'rotate(4deg)'}}>20문제!</div>
    <div style={{position: 'absolute', left: 40, width: 840, top: 600, textAlign: 'center', fontFamily: KO, fontSize: 76, color: C.white, ...outline(12)}}>너는 몇 개 <span style={{color: C.lime}}>맞힐까?</span></div>
  </Frame>
);
