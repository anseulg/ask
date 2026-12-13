import React from 'react';

// Original vector V-sign hand with a leopard-print sleeve (matches Leo's hoodie). viewBox 200x320.
export const VHand: React.FC<{height: number}> = ({height}) => {
  const skin = 'url(#vh-skin)', line = '#6b3518';
  const spots = [[38, 268], [86, 262], [136, 276], [64, 302], [114, 306], [166, 262], [168, 304], [24, 300]];
  return (
    <svg height={height} width={height * 200 / 320} viewBox="0 0 200 320">
      <defs>
        <linearGradient id="vh-skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FBC79A" /><stop offset="1" stopColor="#D98A58" /></linearGradient>
        <linearGradient id="vh-sleeve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2BD84" /><stop offset="1" stopColor="#A9783F" /></linearGradient>
      </defs>
      {/* index + middle fingers (V) */}
      <rect x={46} y={18} width={38} height={150} rx={19} transform="rotate(-14 65 160)" fill={skin} stroke={line} strokeWidth={5} />
      <rect x={104} y={14} width={38} height={154} rx={19} transform="rotate(12 123 160)" fill={skin} stroke={line} strokeWidth={5} />
      {/* palm */}
      <rect x={36} y={128} width={128} height={112} rx={44} fill={skin} stroke={line} strokeWidth={5} />
      {/* curled ring + little finger */}
      <rect x={112} y={140} width={56} height={34} rx={17} fill={skin} stroke={line} strokeWidth={4.5} />
      <rect x={108} y={170} width={56} height={32} rx={16} fill={skin} stroke={line} strokeWidth={4.5} />
      {/* thumb folded across */}
      <rect x={40} y={170} width={84} height={34} rx={17} transform="rotate(-18 80 187)" fill={skin} stroke={line} strokeWidth={4.5} />
      {/* finger nails */}
      <ellipse cx={58} cy={38} rx={10} ry={8} fill="#FFE2C8" opacity={0.8} transform="rotate(-14 65 160)" />
      <ellipse cx={123} cy={34} rx={10} ry={8} fill="#FFE2C8" opacity={0.8} transform="rotate(12 123 160)" />
      {/* leopard-print hoodie sleeve with a yellow rib cuff */}
      <rect x={10} y={230} width={180} height={100} rx={22} fill="url(#vh-sleeve)" stroke="#3a2a12" strokeWidth={4} />
      {spots.map(([x, y], i) => (
        <g key={i} transform={`rotate(${i * 41} ${x} ${y})`}>
          <path d={`M${x - 13},${y} q4,-11 14,-9 q11,2 11,9 q-1,9 -12,10 q-12,1 -13,-10z`} fill="#24160a" />
          <ellipse cx={x} cy={y} rx={5} ry={3.5} fill="#B9782F" />
        </g>
      ))}
      <rect x={12} y={222} width={176} height={26} rx={12} fill="#F2C440" stroke="#3a2a12" strokeWidth={4} />
      <path d="M30,226 v18 M54,226 v18 M78,226 v18 M102,226 v18 M126,226 v18 M150,226 v18 M172,226 v18" stroke="#C9971E" strokeWidth={3} />
    </svg>
  );
};
