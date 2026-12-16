import React from 'react';
import {C, EN, KO, outline} from './brand';

// Original type emblems (simple vector shapes, no franchise artwork).
export const TYPE: Record<string, {c1: string; c2: string}> = {
  fire: {c1: '#FF5A1F', c2: '#FFC58A'}, water: {c1: '#2F8BFF', c2: '#B5DAFF'}, grass: {c1: '#2BC46B', c2: '#C8F5C0'},
  electric: {c1: '#FFC400', c2: '#FFF3A0'}, fish: {c1: '#FF7043', c2: '#FFD3B5'}, dragon: {c1: '#6C5CE7', c2: '#D6CCFF'},
  ghost: {c1: '#7B4BC9', c2: '#DCC8FF'}, bug: {c1: '#8BC34A', c2: '#E6F5C0'}, poison: {c1: '#B04BD8', c2: '#F0C8FF'},
  fighting: {c1: '#D2452F', c2: '#FFC9B8'}, rock: {c1: '#B8963A', c2: '#F2E2B0'}, wing: {c1: '#3F7BD9', c2: '#CFE0FF'},
  steel: {c1: '#7F95AD', c2: '#E2EAF2'}, ground: {c1: '#C98A3E', c2: '#F6DDB8'}, aura: {c1: '#2F6BD6', c2: '#C6D8FF'},
  dark: {c1: '#4A4470', c2: '#C9C3EA'}, slime: {c1: '#A070E0', c2: '#E8D8FF'}, scale: {c1: '#E0A030', c2: '#FFE7B0'},
  phantom: {c1: '#2FA88F', c2: '#C2F0E4'}, ice: {c1: '#34B9DD', c2: '#D2F4FF'},
};

const P: Record<string, string> = {
  fire: 'M0,-105 C40,-50 85,-10 70,45 C60,90 -60,95 -70,45 C-80,0 -45,-20 -30,-60 C-20,-30 -5,-25 0,-105Z',
  water: 'M0,-100 C50,-25 72,10 72,40 A72,72 0 0 1 -72,40 C-72,10 -50,-25 0,-100Z',
  grass: 'M-80,80 C-90,-20 -10,-100 90,-95 C95,10 20,90 -80,80Z M-80,80 L40,-40',
  electric: 'M20,-100 L-55,15 L-5,15 L-25,100 L55,-15 L5,-15Z',
  fish: 'M-95,0 C-40,-70 50,-60 70,0 C50,60 -40,70 -95,0Z M70,0 L110,-45 L110,45Z',
  dragon: 'M0,-105 L80,-20 L50,95 L-50,95 L-80,-20Z',
  ghost: 'M-70,95 L-70,-20 A70,75 0 0 1 70,-20 L70,95 L35,65 L0,95 L-35,65Z',
  bug: 'M0,-60 A60,80 0 1 1 -0.1,-60Z M-25,-70 L-55,-110 M25,-70 L55,-110',
  poison: 'M-30,30 A55,55 0 1 1 -29.9,30Z M50,-40 A35,35 0 1 1 50.1,-40Z',
  fighting: 'M-70,-60 L50,-60 A30,30 0 0 1 50,0 L60,0 A30,30 0 0 1 60,60 L-50,90 L-70,40Z',
  rock: 'M-60,-80 L60,-90 L100,0 L60,85 L-60,90 L-100,0Z',
  wing: 'M-100,40 C-60,-80 40,-110 100,-90 C60,-60 50,-30 70,-20 C30,0 20,20 40,30 C0,50 -50,60 -100,40Z',
  steel: 'M0,-100 L87,-50 L87,50 L0,100 L-87,50 L-87,-50Z',
  ground: 'M-110,80 L-40,-60 L0,0 L40,-90 L110,80Z',
  aura: 'M-100,0 A100,100 0 1 1 -99.9,0Z',
  dark: 'M30,-100 A100,100 0 1 0 30,100 A75,75 0 1 1 30,-100Z',
  slime: 'M-90,70 C-100,-30 -40,-95 0,-95 C40,-95 100,-30 90,70 C60,95 -60,95 -90,70Z',
  scale: 'M0,-100 L90,-60 L80,40 L0,100 L-80,40 L-90,-60Z',
  phantom: 'M-100,30 L60,-60 L100,-90 L80,-40 L10,60 Z',
  ice: 'M0,-100 L0,100 M-87,-50 L87,50 M-87,50 L87,-50',
};

export const Emblem: React.FC<{type: string; size: number; color: string}> = ({type, size, color}) => {
  const line = type === 'ice' || type === 'grass';
  return (
    <svg width={size} height={size} viewBox="-120 -120 240 240">
      <path d={P[type] || P.dragon} fill={type === 'ice' ? 'none' : color} stroke={line ? (type === 'ice' ? color : 'rgba(0,0,0,.25)') : 'rgba(0,0,0,.22)'}
        strokeWidth={type === 'ice' ? 26 : 6} strokeLinecap="round" strokeLinejoin="round" fillRule="evenodd" />
      {type === 'aura' && <circle r={55} fill="none" stroke="#fff" strokeWidth={14} opacity={0.8} />}
      {type === 'ghost' && <><circle cx={-25} cy={-10} r={12} fill="#fff" /><circle cx={25} cy={-10} r={12} fill="#fff" /></>}
    </svg>
  );
};

// Original quiz card (golden frame). `mode` = first form / mystery / final form.
export const QuizCard: React.FC<{
  w: number; type: string; nameKo: string; nameEn: string; label: string; mystery?: boolean; glow?: number;
}> = ({w, type, nameKo, nameEn, label, mystery, glow = 0}) => {
  const h = w * 1.4, col = TYPE[type] || TYPE.dragon, isFinal = label === 'FINAL FORM' && !mystery;
  return (
    <div style={{width: w, height: h, borderRadius: w * 0.06, padding: w * 0.035, boxSizing: 'border-box',
      background: `linear-gradient(145deg, #FFF3B0, ${C.gold} 35%, #E0A800 70%, #FFE680)`,
      boxShadow: `0 24px 60px rgba(0,0,0,.5), 0 0 ${40 + glow * 80}px rgba(255,215,0,${0.25 + glow * 0.55})`}}>
      <div style={{width: '100%', height: '100%', borderRadius: w * 0.04, overflow: 'hidden', position: 'relative',
        background: mystery ? 'linear-gradient(160deg,#1d2d5c,#0d1838)' : `linear-gradient(160deg, ${col.c2}, #ffffff 45%, ${col.c2})`}}>
        <div style={{position: 'absolute', left: '6%', right: '6%', top: '4%', height: '14%', borderRadius: 14,
          background: mystery ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.85)', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: '5%'}}>
          <div style={{fontFamily: KO, fontSize: w * 0.085, color: mystery ? C.lime : C.navy, lineHeight: 1}}>{mystery ? '???' : nameKo}</div>
          <div style={{fontFamily: EN, fontSize: w * 0.045, color: mystery ? 'rgba(255,255,255,.6)' : '#55607a', marginTop: 4}}>{mystery ? 'FINAL FORM' : nameEn.toUpperCase()}</div>
        </div>
        <div style={{position: 'absolute', left: '6%', right: '6%', top: '21%', height: '58%', borderRadius: 18,
          background: mystery ? 'radial-gradient(circle, #2b3f7a, #0d1838)' : isFinal ? `radial-gradient(circle, ${col.c2} 0%, ${col.c1} 70%, #1a1a1a 160%)` : `radial-gradient(circle, #ffffff 0%, ${col.c2} 55%, ${col.c1} 140%)`,
          border: `${isFinal ? 7 : 4}px solid ${mystery ? C.lime : isFinal ? C.gold : col.c1}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {mystery
            ? <div style={{fontFamily: EN, fontSize: w * 0.42, color: C.lime, ...outline(6, C.navy)}}>?</div>
            : <Emblem type={type} size={w * (isFinal ? 0.66 : 0.5)} color={isFinal ? '#FFFFFF' : col.c1} />}
        </div>
        <div style={{position: 'absolute', left: '6%', right: '6%', bottom: '4%', height: '13%', borderRadius: 14,
          background: mystery ? 'rgba(0,255,102,.12)' : col.c1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: EN, fontSize: w * 0.05, color: '#fff', letterSpacing: 2}}>{label}</div>
      </div>
    </div>
  );
};

// Small chevron drawn as a vector (no arrow glyphs, so no broken boxes).
export const Chevron: React.FC<{size?: number; color?: string}> = ({size = 26, color = C.lime}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M7 3 L17 12 L7 21" fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
