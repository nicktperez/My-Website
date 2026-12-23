import './valley.css'

// Coordinates follow each illustration, including the slightly taller tablet crop.
const scenes = [
  {
    layout: 'wide', view: '0 0 1000 444.44',
    clouds: ['translate(491 97)', 'translate(650 75) scale(.65)'],
    windows: 'M877 195l25-4v11l-25 3zM907 191l22 3v10l-22-2z',
    glints: [[465,297],[431,307],[385,315],[430,325],[462,337],[400,347],[327,358],[310,364],[341,373],[401,385],[461,398],[478,405],[442,420]],
  },
  {
    layout: 'narrow', view: '0 0 500 525.9',
    clouds: ['translate(22 47) scale(.76)', 'translate(204 34) scale(.55)'],
    windows: 'M374 156l31-5v14l-31 4zM410 151l23 4v12l-23-3z',
    glints: [[139,243],[108,254],[165,265],[224,276],[218,283],[175,294],[128,303],[131,309],[164,318],[194,326],[223,339],[204,350],[168,366]],
  },
]

export default function ValleyMotion() {
  return <>
    {scenes.map(scene => <svg key={scene.layout} className={`weather ${scene.layout}`}
      viewBox={scene.view} preserveAspectRatio="none" aria-hidden="true">
      {scene.clouds.map(position => <g key={position} transform={position}>
        <g className="cirrus" strokeLinecap="round" fill="none">
          <path stroke="#cf642d" d="M0 2h17m4 0h66m-73-2h31m4 0h20M30-2h26M38-4h9M32 4h45m4 0h25M48 6h14"/>
          <path stroke="#fff8de" d="M25 1h38M42-1h10M56 3h34"/>
        </g>
      </g>)}
      <g className="current" stroke="#fffbe7" strokeLinecap="round">
        {scene.glints.map(([x,y],i) => <g key={y} transform={`translate(${x} ${y})`}>
          <path className="glint" style={{animationDelay: `-${(i * 1.73) % 5}s`}}
            d="M-6 0h9m2 0h2m-6 2h4" />
        </g>)}
      </g>
      <path className="lantern" d={scene.windows} fill="#ffdc7c"/>
    </svg>)}
    <svg className="flock" viewBox="0 0 90 32" aria-hidden="true" fill="currentColor">
      <path d="M0 16q9 -1 16 6q7 -5 16 -3q-11 0 -16 7q-6 -7 -16 -10"/>
      <path d="M52 7Q62 3 66 8Q74 0 84 1Q72 4 67 12Q62 7 52 7"/>
    </svg>
  </>
}
