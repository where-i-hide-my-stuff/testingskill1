import { useId } from 'react'
import type { Part, Spec } from './data'

const DIAL = { black: ['#2c2c2f', '#0a0a0b'], ivory: ['#f6f1e4', '#d8cfb9'], navy: ['#35538a', '#0e1d40'], forest: ['#34634b', '#0f271c'] }
const METAL = { rose: ['#f0cfae', '#b47b52'], steel: ['#f1f3f5', '#858b92'] }
const LEATHER = { black: '#1a1715', brown: '#5a3822', steel: '' }

// One drawing for every watch: full watch, or a single layer of it.
export function WatchArt({ spec, part, label }: { spec: Spec; part?: Part; label?: string }) {
  const id = useId().replace(/:/g, '')
  const [m1, m2] = METAL[spec.metal]
  const [d1, d2] = DIAL[spec.dial]
  const ink = spec.dial === 'ivory' ? '#3a3328' : '#eadcc2'
  const m = `url(#${id}m)`, s = `url(#${id}s)`
  const defs = (
    <defs>
      <linearGradient id={id + 'm'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={m1} /><stop offset="1" stopColor={m2} /></linearGradient>
      <linearGradient id={id + 's'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={METAL.steel[0]} /><stop offset="1" stopColor={METAL.steel[1]} /></linearGradient>
      <radialGradient id={id + 'd'} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor={d1} /><stop offset="1" stopColor={d2} /></radialGradient>
    </defs>
  )
  const crystal = (
    <g>
      <circle cx="100" cy="100" r="90" fill="#bed7e1" fillOpacity=".14" stroke="#ebf8ff" strokeOpacity=".75" strokeWidth="2" />
      <path d="M40 70 A66 66 0 0 1 120 38" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
  const dial = (
    <g>
      <circle cx="100" cy="100" r="86" fill={`url(#${id}d)`} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x="98.5" y="19" width="3" height={i % 3 === 0 ? 14 : 9} fill={ink} transform={`rotate(${i * 30} 100 100)`} />)}
      {spec.diver && <circle cx="100" cy="100" r="82" fill="none" stroke={ink} strokeWidth="3" strokeDasharray="1.6 7.2" opacity=".7" />}
      <text x="100" y="58" textAnchor="middle" fontSize="9" letterSpacing="3" fill={ink} fontFamily="Georgia,serif">AUREL</text>
      {spec.chrono
        ? [[68, 100], [132, 100], [100, 136]].map(([x, y]) => <g key={x + '' + y}><circle cx={x} cy={y} r="14" fill="rgba(0,0,0,.28)" stroke={ink} strokeWidth=".8" /><line x1={x} y1={y} x2={x} y2={y - 10} stroke={ink} /></g>)
        : <rect x="140" y="94" width="17" height="12" fill="#f3efe6" stroke={m2} />}
      {spec.moon && <g><circle cx="100" cy="138" r="14" fill="#0f1d3d" stroke={ink} strokeWidth=".8" /><circle cx="104" cy="136" r="8" fill="#e9dfc6" /><circle cx="108" cy="134" r="7.5" fill="#0f1d3d" /></g>}
    </g>
  )
  const hands = (
    <g>
      <g transform="rotate(305 100 100)"><polygon points="95,106 100,50 105,106" fill={m} /></g>
      <g transform="rotate(60 100 100)"><polygon points="97,108 100,28 103,108" fill={m} /></g>
      <g transform="rotate(190 100 100)"><line x1="100" y1="118" x2="100" y2="22" stroke="#c0452d" strokeWidth="1.2" /></g>
      <circle cx="100" cy="100" r="4.5" fill={m} />
    </g>
  )
  const movement = (
    <g>
      <circle cx="100" cy="100" r="82" fill="#2d2823" stroke={m} strokeWidth="3" />
      <circle cx="72" cy="88" r="25" fill="#7d6232" stroke="#d6b062" strokeWidth="7" strokeDasharray="5 3.4" />
      <circle cx="128" cy="76" r="18" fill="#8d8f93" stroke="#cfd3d8" strokeWidth="6" strokeDasharray="4 3" />
      <circle cx="124" cy="128" r="26" fill="#7d6232" stroke="#d6b062" strokeWidth="7" strokeDasharray="5 3.4" />
      <path d="M30 100 A70 70 0 0 1 170 100 L100 100Z" fill={m} opacity=".92" />
      {[[72, 88], [128, 76], [124, 128], [60, 130], [150, 104]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r="3.2" fill="#c8323c" stroke="#e8c37a" />)}
    </g>
  )
  const body = (
    <g>
      <rect x="62" y="-14" width="76" height="30" rx="8" fill={m} /><rect x="62" y="184" width="76" height="30" rx="8" fill={m} />
      <circle cx="100" cy="100" r="93" fill="none" stroke={m} strokeWidth="14" />
      <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="1.5" />
      <rect x="194" y="90" width="13" height="20" rx="3" fill={m} />
    </g>
  )
  const back = (
    <g>
      <circle cx="100" cy="100" r="90" fill={m} /><circle cx="100" cy="100" r="62" fill="rgba(0,0,0,.14)" stroke="rgba(255,255,255,.4)" />
      <text x="100" y="98" textAnchor="middle" fontSize="12" letterSpacing="4" fill="rgba(0,0,0,.55)" fontFamily="Georgia,serif">AUREL</text>
      <text x="100" y="114" textAnchor="middle" fontSize="6" letterSpacing="2" fill="rgba(0,0,0,.5)">SWISS MADE · 50M</text>
    </g>
  )
  const strap = spec.strap === 'steel'
    ? <g>{Array.from({ length: 6 }, (_, i) => <g key={i}><rect x="66" y={-76 + i * 13} width="68" height="11" rx="2" fill={s} /><rect x="66" y={202 + i * 13} width="68" height="11" rx="2" fill={s} /></g>)}</g>
    : <g>{[-86, 182].map((y) => <g key={y}><rect x="68" y={y} width="64" height="104" rx="6" fill={LEATHER[spec.strap]} /><path d={`M76 ${y + 6}V${y + 98}M124 ${y + 6}V${y + 98}`} stroke="rgba(255,235,200,.3)" strokeDasharray="3 3" /></g>)}</g>
  const parts = { crystal, dial, hands, movement, case: body, caseback: back }
  return (
    <svg viewBox={part ? '-10 -10 220 220' : '-10 -90 220 380'} role="img" aria-label={label ?? (part ? `Watch ${part}` : 'AUREL watch')}>
      {defs}
      {part ? parts[part] : <>{strap}{body}{dial}{hands}{crystal}</>}
    </svg>
  )
}
