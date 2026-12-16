import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame, interpolate} from 'remotion';

export const C = {
  lime: '#00FF66', gold: '#FFD700', blue: '#176BFF', red: '#FF4242', navy: '#152449', white: '#FFFFFF', ink: '#1A1A1A',
  cream: '#F4EEDF', mag: '#E8392F',
};
export const KO = 'DoHyeon, sans-serif';
export const EN = 'MontserratXB, sans-serif';

// Load brand fonts once (DoHyeon for Korean, Montserrat ExtraBold for English) before any frame renders.
export const useBrandFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const faces = [
      new FontFace('DoHyeon', `url(${staticFile('assets/fonts/do-hyeon-korean-400-normal.woff2')})`),
      new FontFace('DoHyeon', `url(${staticFile('assets/fonts/do-hyeon-latin-400-normal.woff2')})`, {unicodeRange: 'U+0000-00FF, U+2000-206F, U+20AC'}),
      new FontFace('MontserratXB', `url(${staticFile('assets/fonts/montserrat-latin-800-normal.woff2')})`),
    ];
    Promise.all(faces.map((f) => f.load())).then((loaded) => {
      loaded.forEach((f) => (document as any).fonts.add(f));
      continueRender(handle);
    });
  }, [handle]);
};

export const outline = (w = 6, col = C.ink) => ({
  WebkitTextStroke: `${w}px ${col}`, paintOrder: 'stroke fill' as const,
});

// Brand background: navy radial gradient tinted with a scene colour + slowly rotating speed lines.
export const SpeedBg: React.FC<{tint: string; cx?: number; cy?: number; w?: number; h?: number; strength?: number}> = ({tint, cx = 420, cy = 470, w = 1920, h = 1080, strength = 0.22}) => {
  const f = useCurrentFrame();
  const rays = Array.from({length: 36}, (_, i) => i);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${cx}px ${cy}px, ${tint} 0%, ${C.navy} 62%, #0b1430 100%)`}}>
      <svg width={w} height={h} style={{position: 'absolute', opacity: strength}}>
        <g transform={`translate(${cx},${cy}) rotate(${f * 0.08})`}>
          {rays.map((i) => {
            const a = (i / 36) * Math.PI * 2, d = 0.045;
            const R = 2600;
            return <path key={i} d={`M0,0 L${Math.cos(a - d) * R},${Math.sin(a - d) * R} L${Math.cos(a + d) * R},${Math.sin(a + d) * R} Z`} fill={i % 2 ? C.gold : C.lime} />;
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Top-left round logo (no border/box) + top-right handle badge.
export const Chrome: React.FC<{logo?: number; handleY?: number}> = ({logo = 118, handleY = 34}) => (
  <>
    <Img src={staticFile('assets/common/leoppa-logo.jpg')} style={{position: 'absolute', left: 36, top: 26, width: logo, height: logo, borderRadius: '50%', objectFit: 'cover'}} />
    <div style={{position: 'absolute', right: 40, top: handleY, padding: '10px 26px', borderRadius: 40, background: 'rgba(21,36,73,.85)', color: C.lime, fontFamily: EN, fontSize: 30}}>@leoppa_kr</div>
  </>
);

export const Leo: React.FC<{right?: number; bottom: number; height: number; bounceAt?: number; style?: React.CSSProperties}> = ({right = 30, bottom, height, bounceAt, style}) => {
  const f = useCurrentFrame();
  const b = bounceAt === undefined ? 0 : f < bounceAt ? 0 : Math.max(0, Math.sin(((f - bounceAt) / 14) * Math.PI)) * (f - bounceAt < 14 ? 34 : 0);
  const breathe = Math.sin(f / 22) * 4;
  return (
    <Img src={staticFile('assets/common/leo-3d.png')}
      style={{position: 'absolute', right, top: 1080 - bottom - height - b + breathe, height, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.45))', ...style}} />
  );
};

// Watermark (15–20% opacity) placed over a card edge so it is hard to crop.
export const Watermark: React.FC<{x: number; y: number; rot?: number; size?: number}> = ({x, y, rot = -8, size = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, fontFamily: EN, fontSize: size, color: 'rgba(255,255,255,.18)', whiteSpace: 'nowrap'}}>@leoppa_kr</div>
);

export const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3)});
export const pop = (f: number, a: number, dur = 9) => {
  const t = Math.max(0, Math.min(1, (f - a) / dur));
  const c1 = 1.70158, c3 = c1 + 1;
  return t <= 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
