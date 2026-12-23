import { useId } from 'react'
import './patches.css'

const pine = 'M0 0l-6 11h3l-6 10h4l-7 11h24L5 21h4L3 11h3z'
const shield = 'M50 4Q76 4 94 18V49Q93 79 50 97Q7 79 6 49V18Q24 4 50 4Z'
const round = 'M50 3a47 47 0 1 1 0 94 47 47 0 1 1 0-94'
const hex = 'M50 3L91 26V74L50 97 9 74V26Z'
const arch = 'M7 52A43 47 0 0 1 93 52V83Q50 107 7 83Z'
const gold = '#ffbd58'
const cream = '#ffebbd'
const orange = '#db5926'
const ink = '#102e28'

function Peaks() {
  return <>
    <path fill="#638987" d="M0 55L24 33 34 42 53 22 79 50 89 42 100 52V93H0Z"/>
    <path fill={cream} d="M10 48l14-15 10 9-9-4-2 5-2-4zm23-5 20-21 24 26-20-15 4 10-10-9-7 8 3-9z"/>
    <path fill={ink} d="M0 49L28 58 39 56 71 49 100 59V100H0Z"/>
    {[12,21,80,89].map((x,i) => <path key={x} fill={ink} transform={`translate(${x} ${i%2 ? 44 : 36}) scale(.8)`} d={pine}/>)}
  </>
}

const patches = {
  mactrace: {shape:shield, sky:gold, art:<>
    <circle cx="66" cy="32" r="17" fill={orange}/>
    <Peaks/>
    <g stroke={ink} strokeWidth="12" strokeLinecap="round">
      <path d="M57 58L76 77"/><circle cx="44" cy="46" r="21"/>
    </g>
    <g stroke={cream} strokeWidth="4" strokeLinecap="round">
      <path d="M59 61L74 76"/><circle cx="44" cy="46" r="21" fill={ink}/>
      <path d="M44 38V46H34V54M44 46H54V54" fill="none" strokeWidth="2.5"/>
    </g>
    <g fill={gold}><circle cx="44" cy="36" r="4"/><circle cx="34" cy="55" r="4"/><circle cx="54" cy="55" r="4"/></g>
  </>},
  siem: {shape:arch, sky:'#e97638', art:<>
    <circle cx="50" cy="41" r="25" fill={gold}/>
    <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round">
      <path d="M35 24q-13 11 0 23m30-23q13 11 0 23M40 29q-7 6 0 13m20-13q7 6 0 13"/>
      <path d="M50 35L38 76M50 35L62 76M44 56l14 11H42l14-11Z"/>
    </g>
    <circle cx="50" cy="35" r="5" fill={ink}/>
    <path fill={ink} d="M0 51L24 65 43 71 72 63 100 46V100H0Z"/>
    <path d={pine} transform="translate(22 43)" fill={ink}/><path d={pine} transform="translate(78 39)" fill={ink}/>
    <path d="M18 76H35L41 70 47 83 54 62 60 76H82" stroke={gold} strokeWidth="3" fill="none"/>
  </>},
  orbit: {shape:round, sky:'#192f45', art:<>
    <g fill={cream}><path d="M31 19l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM72 57l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
      <circle cx="57" cy="18" r="2"/><circle cx="27" cy="73" r="1.8"/><circle cx="17" cy="45" r="1.4"/>
    </g>
    <g transform="rotate(-27 50 50)">
      <circle cx="50" cy="50" r="21" fill={orange}/>
      <path d="M30 44Q37 22 61 33L69 41 30 47ZM31 57H69L65 62H35Z" fill={gold}/>
      <path d="M29 43C-30 58 130 58 71 43" fill="none" stroke={cream} strokeWidth="3"/>
      <circle cx="84" cy="46" r="4" fill={gold}/>
    </g>
  </>},
  resume: {shape:shield, sky:'#ba4c23', art:<>
    <path fill={cream} d="M27 21H57L71 35V73H27Z"/>
    <path fill={gold} d="M55 21V37H71Z"/>
    <path stroke={ink} strokeWidth="4" d="M35 40H50M35 50H60M35 60H49"/>
    <path fill={gold} stroke={ink} strokeWidth="3" d="M49 75L52 63 75 40 83 48 60 71Z"/>
  </>},
  listing: {shape:arch, sky:gold, art:<>
    <circle cx="63" cy="33" r="16" fill={orange}/><Peaks/>
    <path fill={cream} stroke={ink} strokeWidth="4" d="M29 51L50 32 71 51V76H29Z"/>
    <path fill={orange} d="M43 55H57V74H43Z"/>
  </>},
  quest: {shape:hex, sky:'#563349', art:<>
    <path fill={orange} stroke={cream} strokeWidth="3" d="M50 19L78 35V65L50 81 22 65V35Z"/>
    <path stroke={cream} fill="none" strokeWidth="3" d="M22 35L50 31 78 35 67 61 50 81 33 61ZM33 61L50 31 67 61ZM22 65L33 61M67 61L78 65M50 19V31"/>
  </>},
}

export type PatchName = keyof typeof patches

export default function ProjectPatch({name}: {name: PatchName}) {
  const id = useId()
  const {shape,sky,art} = patches[name]
  return <svg className="project-patch" viewBox="0 0 100 100" aria-hidden="true">
    <defs><clipPath id={id}><path d={shape}/></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      <path d={shape} fill={sky}/>
      {art}
      <path d={shape} fill="none" stroke={ink} strokeWidth="19"/>
      <path d={shape} fill="none" stroke={cream} strokeWidth="13" strokeDasharray="1.2 2.6" opacity=".65"/>
      <path d={shape} fill="none" stroke={ink} strokeWidth="8"/>
    </g>
    <path d={shape} fill="none" stroke={ink} strokeWidth="3"/>
  </svg>
}
