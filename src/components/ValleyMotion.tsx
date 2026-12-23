import './valley.css'

// Night-sky starfield & shooting star coordinates matched to hero-night.webp (1000×444.44) and mobile-night.webp (500×525.9).
const scenes = [
  {
    layout: 'wide',
    view: '0 0 1000 444.44',
    dots: [
      [445, 34, 1.1], [488, 22, 1.4], [528, 46, 1.0], [548, 18, 1.3],
      [656, 26, 1.5], [696, 48, 1.1], [728, 20, 1.4], [764, 52, 1.2],
      [808, 30, 1.5], [848, 44, 1.1], [892, 24, 1.3], [936, 38, 1.4],
      [964, 18, 1.1], [472, 74, 1.0], [674, 72, 1.1], [830, 74, 1.2],
    ],
    sparkles: [
      [510, 30, 1], [676, 36, 1.15], [786, 24, .95], [918, 52, 1.05],
    ],
    meteor: { x: 855, y: 18, angle: 152 },
  },
  {
    layout: 'narrow',
    view: '0 0 500 525.9',
    dots: [
      [34, 26, 1.2], [68, 48, 1.0], [92, 18, 1.3], [246, 22, 1.4],
      [284, 42, 1.1], [318, 18, 1.5], [358, 36, 1.2], [398, 20, 1.3],
      [442, 34, 1.4], [474, 52, 1.1], [268, 72, 1.0], [428, 68, 1.1],
    ],
    sparkles: [
      [52, 36, 1], [298, 28, 1.1], [418, 44, .95],
    ],
    meteor: { x: 448, y: 16, angle: 150 },
  },
]

// Classic minimal hand-drawn V-wing bird with hinged left/right wing arms for a natural, gentle beat.
function ClassicBird({ className }: { className: string }) {
  return <svg className={`bird ${className}`} viewBox="-18 -14 36 24" aria-hidden="true">
    <g className="bird-body" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path className="wing wing-left" d="M0 0 Q-6 -7 -14 -3" />
      <path className="wing wing-right" d="M0 0 Q6 -7 14 -3" />
    </g>
  </svg>
}

export default function ValleyMotion() {
  return <>
    {scenes.map(scene => {
      const meteorGradId = `meteor-grad-${scene.layout}`
      return <svg key={scene.layout} className={`weather ${scene.layout}`}
        viewBox={scene.view} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={meteorGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff8df" stopOpacity="0" />
            <stop offset="72%" stopColor="#fff3cb" stopOpacity=".65" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
        </defs>
        <g className="night-sky">
          {scene.dots.map(([dx, dy, r], i) => (
            <circle key={`d-${i}`} className="twinkle" cx={dx} cy={dy} r={r}
              style={{ animationDelay: `-${(i * 1.13) % 4.6}s`, animationDuration: `${3.1 + (i % 4) * .65}s` }} />
          ))}
          {scene.sparkles.map(([sx, sy, sc], i) => (
            <g key={`s-${i}`} transform={`translate(${sx} ${sy}) scale(${sc})`}>
              <path className="sparkle" d="M0 -4.8 L1 -1 L4.8 0 L1 1 L0 4.8 L-1 1 L-4.8 0 L-1 -1 Z"
                style={{ animationDelay: `-${(i * 1.7) % 4.5}s`, animationDuration: `${3.8 + i * .55}s` }} />
            </g>
          ))}
          <g transform={`translate(${scene.meteor.x} ${scene.meteor.y}) rotate(${scene.meteor.angle})`}>
            <g className="shooting-star">
              <line x1="-68" y1="0" x2="0" y2="0" stroke={`url(#${meteorGradId})`} strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="1.4" fill="#fffdf2" />
            </g>
          </g>
        </g>
      </svg>
    })}
    <div className="flock" aria-hidden="true">
      <ClassicBird className="bird-lead" />
      <ClassicBird className="bird-trail" />
    </div>
  </>
}
