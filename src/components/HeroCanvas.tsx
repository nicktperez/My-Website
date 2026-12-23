import { useState } from 'react'
import { FS_NODES, type FsNodeId } from './fsNodes'

// All hardware shares the same 2:1 isometric projection.
const positions = {
  root: [154, 420], experience: [350, 322], projects: [350, 91],
  story: [582, 232], skills: [118, 232], contact: [546, 420],
} as const

const routes = [
  'M154 420L350 322L546 420',
  'M118 232L350 91L582 232',
  'M118 232L144 245L170 232L350 322L530 232L556 245L582 232',
  'M154 420L52 369L52 265L118 232',
  'M546 420L648 369L648 265L582 232',
  'M154 420L350 518L546 420',
]

function Rack({ x, y, layers }: {x: number; y: number; layers: number}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({length: layers}, (_, i) => (
        <g key={i} transform={`translate(0 ${-i * 16})`}>
          <path d="M-31 0L0 -15.5L31 0V14L0 29.5L-31 14Z" fill="#081634" stroke="currentColor" strokeWidth=".8"/>
          <path d="M0 15.5L31 0V14L0 29.5Z" fill="currentColor" opacity=".34"/>
          <path d="M-31 0L0 -15.5L31 0L0 15.5Z" fill="url(#steel)" stroke="currentColor" strokeWidth=".9"/>
          <path d="M-31 0L0 -15.5L31 0L0 15.5Z" fill="currentColor" opacity={i===layers-1 ? .7 : .25}/>
          <path d="M-27 8l4 2m2 1l2 1" stroke="#dbffff" strokeWidth="2.3"/>
          <path d="M-16 13.5l12 6M4 19.5l23 -11.5" stroke="currentColor" strokeWidth="2" strokeDasharray="1 1.5"/>
          <path d="M-30 1L0 16L30 1" fill="none" stroke="#d4efff" opacity=".7"/>
        </g>
      ))}
    </g>
  )
}

function Hardware({id}: {id: FsNodeId}) {
  const core = id === 'experience'
  return (
    <g className="hardware" transform={core ? 'scale(1.3)' : undefined}>
      <path d="M-83 10L0 51L83 10V17L0 58L-83 17Z" fill="#061027" stroke="currentColor" opacity=".55"/>
      <path d="M-83 0L0 41L83 0V10L0 51L-83 10Z" fill="#102755" stroke="currentColor"/>
      <path d="M-83 6L0 47L83 6" stroke="currentColor" strokeWidth="2" fill="none" filter="url(#bloom)"/>
      <path d="M-83 0L0 -41L83 0L0 41Z" fill="url(#steel)" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M-74 0L0 -36L74 0L0 36Z" stroke="currentColor" strokeDasharray="3 3" fill="#081a39"/>
      {id === 'root' ? (
        <g transform="matrix(1 .5 -1 .5 0 -6)">
          <rect x="-30" y="-30" width="60" height="60" fill="#173e92" stroke="currentColor" strokeWidth="7" strokeDasharray="2 3"/>
          <rect x="-24" y="-24" width="48" height="48" fill="#091836" stroke="currentColor"/>
          <text y="8" fill="white" fontWeight="700" fontSize="23" textAnchor="middle">NP</text>
        </g>
      ) : (
        <>
          <Rack x={0} y={-32} layers={core ? 4 : id==='story' ? 5 : 4}/>
          <Rack x={-34} y={-15} layers={core ? 4 : 3}/>
          <Rack x={34} y={-15} layers={core ? 3 : id==='skills' ? 4 : 2}/>
          <Rack x={0} y={2} layers={core ? 3 : 1}/>
        </>
      )}
    </g>
  )
}

export default function HeroCanvas({paused}: {paused: boolean}) {
  const [focus, setFocus] = useState<FsNodeId | null>(null)
  return (
    <nav className={`pf-map${paused ? ' paused' : ''}`} aria-label="Portfolio directory">
      <svg className="pf-hero-canvas" viewBox="0 0 700 560" aria-hidden="true">
        <defs>
          <linearGradient id="steel" x2="1" y2="1">
            <stop stopColor="#527bb8"/><stop offset="1" stopColor="#071127"/>
          </linearGradient>
          <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="light"/>
            <feMerge><feMergeNode in="light"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <pattern id="pins" width="48" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 12L24 0L48 12L24 24Z" stroke="#649dff" strokeOpacity=".14" fill="none" strokeWidth=".65"/>
            <circle cx="24" cy="0" r="1.6" fill="#83baff" opacity=".6"/>
          </pattern>
        </defs>
        <rect className="map-plane" x="-400" y="-160" width="1500" height="1000" fill="url(#pins)"/>
        <g fill="none">
          {routes.map((d,i) => (
            <g key={d}>
              <path d={d} stroke="#164688" strokeWidth="5"/>
              <path d={d} stroke="#589fff" strokeWidth="1.5"/>
              <path className="packet" d={d} stroke="#c7ffff" strokeWidth="3" strokeDasharray="16 180" filter="url(#bloom)" style={{animationDelay: `-${i*.67}s`}}/>
            </g>
          ))}
        </g>
        {FS_NODES.map(({id,accent}) => (
          <g key={id} transform={`translate(${positions[id].join(' ')})`} className={`rack ${accent}${focus===id ? ' lit' : ''}`}>
            <Hardware id={id}/>
          </g>
        ))}
      </svg>
      {FS_NODES.filter(node => node.id !== 'root').map(({id,path,href,accent}) => (
        <a key={id} href={href} className={`directory ${accent}`}
          style={{left: positions[id][0]/7+'%', top: (positions[id][1]+(id==='experience'? 71 : 55))/5.6+'%'}}
          onMouseEnter={()=>setFocus(id)} onMouseLeave={()=>setFocus(null)}
          onFocus={()=>setFocus(id)} onBlur={()=>setFocus(null)}>
          <span>{path}</span>
        </a>
      ))}
    </nav>
  )
}
