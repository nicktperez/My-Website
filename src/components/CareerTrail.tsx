import './careerTrail.css'

// Positions follow the résumé, newest first.
const symbols = {
  summit: 'M6 29L17 12l7 11 4-6 7 12ZM13 19l4 2 3-4M17 12V6l9 2-9 3',
  launch: 'M14 22Q19 9 31 9q0 12-13 17ZM17 16l-6 1-3 6 6-1m10 1-1 6-6 3 1-6M12 25l-4 5m7-3-3 4M24 15a2 2 0 1 0 .1 0',
  radio: 'M15 32l5-17 5 17M17 27h6m-5-5h4M15 10q-5 5 0 10M25 10q5 5 0 10M11 7q-8 8 0 16M29 7q8 8 0 16M20 13a2 2 0 1 0 .1 0',
  headset: 'M9 22v-3a11 11 0 0 1 22 0v6q0 6-10 6M9 18h5v9H9zM26 18h5v9h-5zM18 30h4v2h-4z',
  star: 'M20 7l3 9 10 1-8 6 3 9-8-6-8 6 3-9-8-6 10-1zM20 13v7l-5 3',
  wrench: 'M26 9a7 7 0 0 0-9 9L8 27l5 5 9-9a7 7 0 0 0 9-9l-5 5-5-5zM12 28l1-1',
  sign: 'M18 13V7h4v6M18 22v10m4-10v10M8 13h20l5 4.5-5 4.5H8zM14 32h12',
}

export function Waypoint({symbol}: {symbol: keyof typeof symbols}) {
  return <span className="trail" aria-hidden="true">
    <svg className="trail-line" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M50 0 C50 23 93 20 79 37 S4 61 23 78 S50 85 50 100"
        fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6"
        strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
    <svg className="waypoint" viewBox="0 0 40 40" stroke="currentColor" fill="none">
      <circle cx="20" cy="20" r="19" fill="var(--surface)" strokeWidth="1.6"/>
      <circle cx="20" cy="20" r="16.5" strokeWidth=".65"/>
      <path d={symbols[symbol]} strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.8"/>
    </svg>
  </span>
}
