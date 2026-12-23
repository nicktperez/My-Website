import type { ReactNode } from 'react'

// Each mark accompanies visible text or a control with its own accessible name.
function mark(name: string, drawing: ReactNode) {
  return function FieldIcon() {
    return <svg className={`field-icon field-${name}`} aria-hidden="true" viewBox="0 0 24 24"
      width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinejoin="round" strokeLinecap="round">{drawing}</svg>
  }
}

function arrow(name: string, angle: number) {
  return mark(name, <g transform={`rotate(${angle} 12 12)`}>
    <path d="M2 12h18M3 9l3 3-3 3" />
    <path d="M12 6l10 6-10 6 3-6z" />
    <path fill="currentColor" stroke="none" d="M12 6l10 6h-7z" />
  </g>)
}

export const ArrowRight = arrow('right', 0)
export const ArrowDown = arrow('down', 90)
export const ArrowUp = arrow('up', -90)
export const ArrowUpRight = arrow('out', -45)

export const Trail = mark('trail', <>
  <path d="M1 16 9 4l5 8 3-5 6 9M6 9l3 1.5 2.5-2M2 20h4m12 0h4"/>
  <path className="accent" d="M13 14c-9 2 9 3-3 7" strokeWidth="2.2"/>
</>)
export const Dividers = mark('dividers', <>
  <path d="M10.5 7 4 22l5-6 3-6 3 6 5 6-6.5-15M12 1v2"/>
  <circle cx="12" cy="5.5" r="2.5"/>
  <path className="accent" d="M3 11q9 8 18 0"/>
</>)
export const Document = mark('document', <>
  <path d="M5 2h10l5 5v15H5zM14 2v6h6M8 12h9m-9 3h7"/>
  <path className="accent" d="M8 18h4"/>
</>)
export const Envelope = mark('envelope', <>
  <path d="M2 5h20v14H2zM2 19l7-7m13 7-7-7M2 5l10 9L22 5"/>
  <circle className="accent" cx="12" cy="13" r="2" fill="currentColor"/>
</>)
export const Journal = mark('journal', <path d="M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M10 8h7m-7 4h5"/>)
export const Tools = mark('tools', <path d="M3 7l4-4 14 14-4 4zM8 8l2-2m2 6 2-2m2 6 2-2M14 6l4-4 4 4-4 4M6 14l-3 3-1 5 5-1 3-3"/>)
export const Summit = mark('summit', <path d="M2 21 11 9l5 7 2-3 5 8H2ZM11 9V2l9 2-9 3M8 13l3 2 2.8-2"/>)

export const ChevronDown = mark('chevron', <path d="M3 8l9 9 9-9-9 5z" fill="currentColor"/>)
export const Copy = mark('copy', <path d="M5 16H2V2h12v3M7 7h11l4 4v11H7zM17 7v5h5M11 16h7m-7 3h4"/>)
export const Check = mark('check', <path d="M2 12l7 8L22 3 9 16z" fill="currentColor"/>)
export const Menu = mark('menu', <path d="M2 5h20M2 12h15m4 0h1M2 19h20" strokeWidth="2.3"/>)
export const Play = mark('play', <path d="M6 3l15 9-15 9zM9 9v6"/>)
export const Lantern = mark('lantern', <>
  <path d="M9 5h6M10 5V3.5a2 2 0 0 1 4 0V5M7 8h10l-1 11H8L7 8ZM6 19h12M8 8l1-3h6l1 3"/>
  <path className="accent" d="M12 11c1.3 1.5 1.7 2.8 1.2 4a1.4 1.4 0 0 1-2.4 0c-.5-1.2-.1-2.5 1.2-4Z" fill="currentColor" stroke="none"/>
</>)
export const SunIcon = mark('sun', <>
  <circle cx="12" cy="12" r="4.5"/>
  <path className="accent" d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>
</>)
const cross = <path d="M11 2h2v9h9v2h-9v9h-2v-9H2v-2h9z" strokeWidth=".8" fill="currentColor"/>
export const Plus = mark('plus', cross)
export const X = mark('close', <g transform="rotate(45 12 12)">{cross}</g>)
