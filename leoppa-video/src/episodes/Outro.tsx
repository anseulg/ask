// LeoPpa Christmas end screen (20 s, 1920x1080, 30 fps).
// Visual identity follows the approved "산타 피카츄?! 크리스마스 포켓몬카드 TOP 10" thumbnail:
// warm Christmas bokeh, red + gold, white/yellow 3D type with a dark outline, glossy red pill.
//
// Fixed layout (owner guideline: left stage x=100~720, right panel, >= 40 px gaps, y=950~1080 empty of text):
//   logo        x=100,  y=48   (h 66)
//   Leo photo   x~123..697, y=160..1080  (original photo, background removed only; never warped or animated after reveal)
//   slogan      right panel, y=80..225
//   video slots 2 x 500x281 at (780,262) and (1320,262)  -> static from frame 90 on (YouTube Studio video elements go here)
//   SEE YOU pill y=580..672
//   subscribe row y=700..790 (circle slot for the YouTube subscribe element at x=780)
//   KO/EN subtitle block y=810..910 (only while the voice-over plays)
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, EN, KO, useBrandFonts} from '../components/brand';

export const OUTRO_FRAMES = 600;
const FPS = 30;
const ENI = 'MontserratBI, sans-serif';

// ---------- layout constants (single source of truth, also used by the QA overlay) ----------
export const L = {
  logo: {x: 100, y: 48, h: 66},
  leo: {h: 920, cx: 410},
  slot1: {x: 780, y: 262, w: 500, h: 281},
  slot2: {x: 1320, y: 262, w: 500, h: 281},
  slogan: {x: 780, y: 80, w: 1040, h: 145},
  pill: {x: 780, y: 580, w: 1040, h: 92},
  subRow: {x: 780, y: 700, h: 90},
  subs: {x: 780, y: 810, w: 1040, h: 100},
};

// ---------- helpers ----------
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const eOut = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
const eInOut = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
const back = (f: number, a: number, dur: number, s = 1.9) => {
  const t = Math.max(0, Math.min(1, (f - a) / dur));
  if (t <= 0) return 0;
  const c3 = s + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
};
const rand = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const useOutroFonts = () => {
  useBrandFonts();
  const [h] = useState(() => delayRender('outro-font'));
  useEffect(() => {
    const ff = new FontFace('MontserratBI', `url(${staticFile('assets/fonts/montserrat-latin-900-italic.woff2')})`, {style: 'normal'});
    ff.load().then((f) => { (document as any).fonts.add(f); continueRender(h); });
  }, [h]);
};

// ---------- background: warm bokeh, snowfall, glow ----------
const R1 = rand(11);
const BOKEH = Array.from({length: 62}, () => {
  const pal = ['#FFD27A', '#FFE9B0', '#FFC24A', '#FFB347', '#FF5A4A', '#FF8A3D', '#FFD27A', '#5BE38C', '#FFF4D6'];
  return {x: R1() * 1920, y: R1() * 1080, r: 22 + R1() ** 2 * 150, c: pal[Math.floor(R1() * pal.length)],
    o: 0.22 + R1() * 0.4, b: 3 + R1() * 14, ph: R1() * 6.28, sp: 0.35 + R1() * 0.5, dx: (R1() - 0.5) * 14};
});
// string of warm fairy lights across the top (slow breathing, no flicker)
const R3 = rand(41);
const FAIRY = Array.from({length: 34}, (_, i) => {
  const x = -20 + i * 60 + R3() * 20;
  return {x, y: 26 + Math.sin(i * 0.55) * 18 + Math.pow(Math.sin((i / 33) * Math.PI), 2) * 44, ph: R3() * 6.28, c: R3() > 0.75 ? '#FF6A4A' : '#FFD98A'};
});
const R2 = rand(23);
const SNOW = Array.from({length: 150}, () => {
  const z = R2();
  return {x: R2() * 1960 - 20, y: R2() * 1120, r: 1.4 + z * 4.6, v: 26 + z * 62, sw: 8 + R2() * 22, ph: R2() * 6.28, o: 0.35 + z * 0.5, blur: z > 0.86 ? 2.5 : 0};
});

const Background: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 75% at 64% 34%, #8C2A22 0%, #5A1A20 30%, #2B1222 62%, #140C1C 100%)'}}>
      {/* soft warm light pools (tree lights far behind) */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 55%, rgba(255,196,90,.30) 0%, rgba(255,196,90,0) 40%), radial-gradient(circle at 92% 18%, rgba(255,214,120,.30) 0%, rgba(255,214,120,0) 30%), radial-gradient(circle at 80% 95%, rgba(255,66,66,.16) 0%, rgba(255,66,66,0) 40%)'}} />
      {BOKEH.map((b, i) => {
        const breathe = 0.85 + 0.15 * Math.sin(t * b.sp + b.ph);
        return <div key={i} style={{position: 'absolute', left: b.x + Math.sin(t * 0.15 + b.ph) * b.dx - b.r, top: b.y - b.r, width: b.r * 2, height: b.r * 2, borderRadius: '50%',
          background: `radial-gradient(circle, ${b.c} 0%, ${b.c} 52%, rgba(0,0,0,0) 72%)`, opacity: b.o * breathe, filter: `blur(${b.b}px)`, mixBlendMode: 'screen'}} />;
      })}
      {FAIRY.map((l, i) => {
        const g = 0.75 + 0.25 * Math.sin(t * 1.1 + l.ph);
        return <div key={'l' + i} style={{position: 'absolute', left: l.x - 16, top: l.y - 16, width: 32, height: 32, borderRadius: '50%', mixBlendMode: 'screen', opacity: g,
          background: `radial-gradient(circle, #FFFFFF 0%, ${l.c} 22%, rgba(255,180,80,.25) 45%, rgba(0,0,0,0) 70%)`}} />;
      })}
      {/* subtle navy vignette keeps the edges calm (no black bars) */}
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 70% at 55% 45%, rgba(0,0,0,0) 55%, rgba(14,11,28,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

const Snow: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {SNOW.map((s, i) => {
        const y = ((s.y + s.v * t) % 1140) - 40;
        const x = s.x + Math.sin(t * 0.9 + s.ph) * s.sw;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: s.r * 2, height: s.r * 2, borderRadius: '50%', background: '#FFFFFF', opacity: s.o * 0.75, filter: s.blur ? `blur(${s.blur}px)` : undefined}} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- 0-1 s: Christmas light sweep ----------
const LightSweep: React.FC<{f: number}> = ({f}) => {
  if (f > 34) return null;
  const p = eInOut(f, 0, 28);             // band position 0..1
  const x = -30 + p * 160;                // % across the frame
  const fade = 1 - eOut(f, 26, 34);
  const R = rand(5);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {/* unrevealed area (cut from the main video) */}
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(11,10,20,0) ${x - 6}%, #0B0A14 ${x + 10}%)`, opacity: fade}} />
      {/* golden light band */}
      <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: fade,
        background: `linear-gradient(105deg, rgba(255,200,90,0) ${x - 22}%, rgba(255,200,90,.35) ${x - 9}%, rgba(255,244,214,.95) ${x}%, rgba(255,200,90,.35) ${x + 7}%, rgba(255,200,90,0) ${x + 16}%)`}} />
      {/* sparkles riding the band */}
      {Array.from({length: 34}, (_, i) => {
        const sy = R() * 1080, off = (R() - 0.5) * 12, sz = 3 + R() * 9;
        const sx = ((x + off) / 100) * 1920 + (1080 - sy) * Math.tan((15 * Math.PI) / 180) * 0.0;
        return <div key={i} style={{position: 'absolute', left: sx - sz, top: sy - sz, width: sz * 2, height: sz * 2, borderRadius: '50%',
          background: 'radial-gradient(circle, #FFFFFF 0%, #FFE7A0 35%, rgba(255,215,0,0) 70%)', opacity: fade * (0.5 + R() * 0.5)}} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- sheen: gentle light reflection passing over gold frames ----------
const Sheen: React.FC<{f: number; at: number[]; dur?: number; angle?: number; strength?: number}> = ({f, at, dur = 36, angle = 110, strength = 0.32}) => {
  const a = at.find((s) => f >= s && f <= s + dur);
  if (a === undefined) return null;
  const x = -40 + eInOut(f, a, a + dur) * 180;
  return <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen',
    background: `linear-gradient(${angle}deg, rgba(255,255,255,0) ${x - 14}%, rgba(255,246,214,${strength}) ${x}%, rgba(255,255,255,0) ${x + 14}%)`}} />;
};
const SHEEN_AT = [180, 330, 480];

// ---------- logo (thumbnail wordmark: red play badge + LeoPpa) ----------
const Logo: React.FC<{f: number}> = ({f}) => {
  const p = eOut(f, 30, 48);
  const s = 0.55 + 0.45 * p;
  const {x, y, h} = L.logo;
  return (
    <div style={{position: 'absolute', left: x, top: y, height: h, display: 'flex', alignItems: 'center', gap: 14, opacity: p,
      transform: `scale(${s})`, transformOrigin: 'left center', filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.45))'}}>
      <svg width={92} height={66} viewBox="0 0 92 66">
        <defs>
          <linearGradient id="lr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF4A4A" /><stop offset="1" stopColor="#E3121C" /></linearGradient>
        </defs>
        <rect x="2" y="2" width="88" height="62" rx="17" fill="url(#lr)" stroke="#FFFFFF" strokeOpacity=".9" strokeWidth="3" />
        <path d="M37 19 L61 33 L37 47 Z" fill="#FFFFFF" />
      </svg>
      <div style={{fontFamily: EN, fontSize: 60, color: C.white, letterSpacing: -1, lineHeight: 1,
        WebkitTextStroke: `7px ${C.ink}`, paintOrder: 'stroke fill', textShadow: '0 4px 0 #1A1A1A'}}>LeoPpa</div>
      <div style={{position: 'absolute', inset: -10, overflow: 'hidden', borderRadius: 18}}><Sheen f={f} at={[50, ...SHEEN_AT]} dur={24} strength={0.45} /></div>
    </div>
  );
};

// ---------- Leo's original photograph (background removed; never warped or animated after reveal) ----------
const LeoPhoto: React.FC<{f: number}> = ({f}) => {
  const p = eOut(f, 60, 84);
  const w = (873 / 1400) * L.leo.h;
  return (
    <>
      <div style={{position: 'absolute', left: L.leo.cx - 430, top: 200, width: 860, height: 860, borderRadius: '50%', opacity: 0.9 * p,
        background: 'radial-gradient(circle, rgba(255,214,110,.42) 0%, rgba(255,150,60,.16) 42%, rgba(255,150,60,0) 70%)'}} />
      <Img src={staticFile('assets/outro/leo-photo-cutout.png')}
        style={{position: 'absolute', left: L.leo.cx - w / 2, top: 1080 - L.leo.h + (1 - p) * 70, height: L.leo.h, width: w, opacity: p,
          filter: 'drop-shadow(0 0 2px rgba(255,236,180,.55)) drop-shadow(0 22px 34px rgba(0,0,0,.5))'}} />
      <div style={{position: 'absolute', left: 455, top: 872, transform: 'rotate(-8deg)', fontFamily: EN, fontSize: 30, color: 'rgba(255,255,255,.18)', opacity: p, whiteSpace: 'nowrap'}}>@leoppa_kr</div>
    </>
  );
};

// ---------- recommendation slots (YouTube Studio places the real video elements on top) ----------
const Slot: React.FC<{f: number; r: {x: number; y: number; w: number; h: number}; at: number}> = ({f, r, at}) => {
  const p = eOut(f, at, at + 24);           // reveal finishes by frame 90; static afterwards
  const s = 0.94 + 0.06 * p;
  return (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, opacity: p, transform: `scale(${s})`, borderRadius: 22,
      padding: 5, boxSizing: 'border-box', background: 'linear-gradient(135deg, #FFF0A8 0%, #FFD700 30%, #C98A12 55%, #FFE27A 78%, #B87910 100%)',
      boxShadow: '0 0 26px rgba(255,215,0,.35), 0 18px 36px rgba(0,0,0,.5)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 17, overflow: 'hidden',
        background: 'linear-gradient(160deg, rgba(36,22,40,.92) 0%, rgba(18,14,30,.94) 100%)', boxShadow: 'inset 0 0 40px rgba(255,200,90,.12)'}}>
        <svg width={r.w - 10} height={r.h - 10} style={{position: 'absolute', inset: 0}}>
          <circle cx={(r.w - 10) / 2} cy={(r.h - 10) / 2} r={38} fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.22)" strokeWidth={3} />
          <path d={`M${(r.w - 10) / 2 - 11} ${(r.h - 10) / 2 - 17} L${(r.w - 10) / 2 + 19} ${(r.h - 10) / 2} L${(r.w - 10) / 2 - 11} ${(r.h - 10) / 2 + 17} Z`} fill="rgba(255,255,255,.3)" />
        </svg>
        <Sheen f={f} at={[at + 20, ...SHEEN_AT]} dur={30} strength={0.22} />
      </div>
    </div>
  );
};

// ---------- 3D brand type (white or yellow fill, dark outline, red-black extrude) ----------
const Glyph: React.FC<{ch: string; size: number; gold?: boolean; font?: string}> = ({ch, size, gold, font = KO}) => {
  const depth = Math.round(size * 0.11);
  const shadow = Array.from({length: depth}, (_, i) => `0 ${i + 1}px 0 ${i < depth * 0.5 ? '#2A0A10' : '#14060A'}`).join(',') + `, 0 ${depth + 8}px 18px rgba(0,0,0,.55)`;
  const base: React.CSSProperties = {fontFamily: font, fontSize: size, lineHeight: 1, whiteSpace: 'pre'};
  return (
    <span style={{position: 'relative', display: 'inline-block'}}>
      <span style={{...base, color: C.ink, WebkitTextStroke: `${size * 0.15}px ${C.ink}`, paintOrder: 'stroke fill', textShadow: shadow}}>{ch}</span>
      <span style={{...base, position: 'absolute', left: 0, top: 0,
        ...(gold
          ? {background: 'linear-gradient(180deg, #FFFBD0 0%, #FFE85A 30%, #FFD700 58%, #FFB300 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}
          : {background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 55%, #E9E4F2 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'})}}>{ch}</span>
    </span>
  );
};

const Slogan: React.FC<{f: number}> = ({f}) => {
  const words: {t: string; gold?: boolean}[] = [{t: '오빤 '}, {t: '레오빠', gold: true}, {t: ' 스타일!'}];
  let k = 0;
  const burst = eOut(f, 112, 128);
  return (
    <div style={{position: 'absolute', left: L.slogan.x, top: L.slogan.y, width: L.slogan.w, height: L.slogan.h, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{position: 'relative', whiteSpace: 'nowrap'}}>
        {words.map((w, wi) => (
          <span key={wi}>
            {[...w.t].map((ch) => {
              const i = k++;
              const a = 90 + i * 2.2;
              const s = back(f, a, 10, 2.2);
              const o = eOut(f, a, a + 4);
              const lift = (1 - eOut(f, a, a + 10)) * 46;
              const rot = (1 - eOut(f, a, a + 10)) * (i % 2 ? 9 : -9);
              return <span key={i} style={{display: 'inline-block', opacity: o, transform: `translateY(${lift}px) rotate(${rot}deg) scale(${s})`, transformOrigin: '50% 80%'}}>
                <Glyph ch={ch} size={108} gold={w.gold} />
              </span>;
            })}
          </span>
        ))}
        {/* sparkle burst at the "!" */}
        {burst > 0 && burst < 1 && Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2, d = 30 + burst * 90;
          return <div key={i} style={{position: 'absolute', right: -6 + Math.cos(a) * d * -1, top: 50 + Math.sin(a) * d, width: 10, height: 10, borderRadius: '50%',
            background: i % 2 ? C.gold : C.white, opacity: 1 - burst, boxShadow: `0 0 12px ${C.gold}`}} />;
        })}
      </div>
    </div>
  );
};

// ---------- SEE YOU IN THE NEXT VIDEO! (thumbnail-style glossy red pill) ----------
const SeeYou: React.FC<{f: number}> = ({f}) => {
  const p = back(f, 120, 12, 1.4);
  const o = eOut(f, 120, 125);
  const words = [{t: 'SEE YOU IN THE '}, {t: 'NEXT VIDEO', gold: true}, {t: '!'}];
  const {x, y, w, h} = L.pill;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: `scaleX(${Math.max(0.001, p)})`, transformOrigin: '50% 50%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: h / 2, border: `4px solid ${C.ink}`,
        background: 'linear-gradient(180deg, #FF6B5E 0%, #F2252C 42%, #C40F19 100%)',
        boxShadow: `inset 0 0 0 3px rgba(255,215,0,.85), 0 8px 0 #5E070C, 0 16px 30px rgba(0,0,0,.5)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 30, right: 30, top: 6, height: h * 0.34, borderRadius: h, background: 'linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,0))'}} />
        <Sheen f={f} at={[132, ...SHEEN_AT.map((s) => s + 8)]} dur={30} strength={0.3} />
      </div>
      <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', whiteSpace: 'pre'}}>
        {words.map((wd, i) => {
          const a = 124 + i * 4;
          const o2 = eOut(f, a, a + 6), dy = (1 - eOut(f, a, a + 8)) * 26;
          return <span key={i} style={{display: 'inline-block', opacity: o2, transform: `translateY(${dy}px)`, fontFamily: ENI, fontSize: 50, letterSpacing: 0.5,
            color: wd.gold ? C.gold : C.white, WebkitTextStroke: `7px ${C.ink}`, paintOrder: 'stroke fill', textShadow: '0 4px 0 #1A1A1A'}}>{wd.t}</span>;
        })}
      </div>
    </div>
  );
};

// ---------- subscribe row: slot circle + 구독 -> 구독중 ✓ + bell (vector icons, no emoji) ----------
const SubscribeRow: React.FC<{f: number}> = ({f}) => {
  const o = eOut(f, 132, 140);
  const press = f >= 140 && f < 146 ? 0.93 : 1;
  const subscribed = f >= 143;
  const ring = eOut(f, 143, 165);
  const bellRot = f >= 148 ? Math.sin((f - 148) * 0.9) * 16 * Math.exp(-(f - 148) / 9) : 0;
  const alertO = eOut(f, 152, 160);
  const {x, y, h} = L.subRow;
  return (
    <div style={{position: 'absolute', left: x, top: y, height: h, width: L.pill.w, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, opacity: o}}>
      {/* circle slot: YouTube subscribe element is placed here in Studio */}
      <div style={{position: 'relative', width: 86, height: 86}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: '50%', padding: 4, boxSizing: 'border-box', background: 'linear-gradient(135deg, #FFF0A8, #FFD700 40%, #C98A12)'}}>
          <Img src={staticFile('assets/common/leoppa-logo.jpg')} style={{width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover'}} />
        </div>
        <div style={{position: 'absolute', inset: -4, borderRadius: '50%', border: `3px solid ${C.gold}`, opacity: (1 - ring) * (ring > 0 ? 1 : 0), transform: `scale(${1 + ring * 0.35})`}} />
      </div>
      {/* subscribe pill */}
      <div style={{transform: `scale(${press})`, height: 64, padding: '0 30px', borderRadius: 32, display: 'flex', alignItems: 'center', gap: 12,
        background: subscribed ? '#2E3140' : 'linear-gradient(180deg, #FF4A4A, #D9121C)', border: `3px solid ${subscribed ? 'rgba(255,255,255,.35)' : C.ink}`,
        boxShadow: '0 8px 18px rgba(0,0,0,.4)'}}>
        <span style={{fontFamily: KO, fontSize: 40, color: C.white, lineHeight: 1}}>{subscribed ? '구독중' : '구독'}</span>
        {subscribed && (
          <svg width={30} height={30} viewBox="0 0 30 30" style={{opacity: eOut(f, 143, 149)}}>
            <path d="M5 16 L12 23 L25 8" fill="none" stroke={C.lime} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {/* bell */}
      <svg width={62} height={62} viewBox="0 0 64 64" style={{transform: `rotate(${bellRot}deg)`, transformOrigin: '50% 12%', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.4))'}}>
        <path d="M32 6 C20 6 14 15 14 26 L14 38 L8 46 L56 46 L50 38 L50 26 C50 15 44 6 32 6 Z" fill={C.gold} stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M25 50 C25 55 28.5 58 32 58 C35.5 58 39 55 39 50 Z" fill={C.gold} stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M22 20 C24 15 28 13 31 13" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth={3} strokeLinecap="round" />
      </svg>
      <span style={{fontFamily: KO, fontSize: 40, color: C.white, opacity: alertO, WebkitTextStroke: `6px ${C.ink}`, paintOrder: 'stroke fill', whiteSpace: 'nowrap'}}>
        알림 <span style={{color: C.lime}}>설정!</span>
      </span>
    </div>
  );
};

// ---------- KO/EN subtitle block (golden zone y=810~910, right panel so it never touches Leo) ----------
export const OUTRO_LINES = [
  {start: 3.0, end: 4.75, ko: '오빤 레오빠 스타일!', en: "That's the LeoPpa style!", hk: '레오빠', he: 'LeoPpa'},
  {start: 4.75, end: 6.6, ko: '다음 영상에서 또 만나요!', en: 'See you in the next video!', hk: '다음 영상', he: 'next video'},
];
const hl = (s: string, w: string, col: string) => {
  const i = s.indexOf(w);
  return i < 0 ? s : <>{s.slice(0, i)}<span style={{color: col}}>{w}</span>{s.slice(i + w.length)}</>;
};
const Subtitles: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const l = OUTRO_LINES.find((x) => t >= x.start && t < x.end);
  if (!l) return null;
  const a = eOut(f, Math.round(l.start * FPS), Math.round(l.start * FPS) + 4);
  const {x, y, w, h} = L.subs;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: a}}>
      <div style={{background: 'rgba(21,36,73,.92)', borderRadius: 22, padding: '8px 34px', textAlign: 'center', border: '2px solid rgba(255,255,255,.12)'}}>
        <div style={{fontFamily: KO, fontSize: 44, color: C.white, lineHeight: 1.12, whiteSpace: 'nowrap'}}>{hl(l.ko, l.hk, C.gold)}</div>
        <div style={{fontFamily: EN, fontSize: 25, color: '#C9D6FF', lineHeight: 1.3, whiteSpace: 'nowrap'}}>{hl(l.en, l.he, C.lime)}</div>
      </div>
    </div>
  );
};

// ---------- composition ----------
export const Outro: React.FC<{showGuides?: boolean}> = ({showGuides}) => {
  useOutroFonts();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#120C1A', overflow: 'hidden'}}>
      <Background f={f} />
      <LeoPhoto f={f} />
      <Slot f={f} r={L.slot1} at={62} />
      <Slot f={f} r={L.slot2} at={66} />
      <Slogan f={f} />
      <SeeYou f={f} />
      <SubscribeRow f={f} />
      <Logo f={f} />
      <Subtitles f={f} />
      <Snow f={f} />
      <LightSweep f={f} />
      {showGuides && <Guides />}
      <Audio src={staticFile('audio/outro_mix.wav')} />
    </AbsoluteFill>
  );
};

// QA overlay: layout boxes + YouTube bottom UI zone (used only for review stills)
const Guides: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 950, bottom: 0, background: 'rgba(0,255,102,.18)', borderTop: '2px dashed #00FF66'}} />
    {[L.slot1, L.slot2, L.slogan, L.pill, {...L.subRow, w: L.pill.w}, L.subs, {x: 100, y: 155, w: 620, h: 870}].map((r: any, i) => (
      <div key={i} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, outline: '2px dashed #00FFFF'}} />
    ))}
  </AbsoluteFill>
);
