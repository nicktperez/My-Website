import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import '@fontsource/libre-caslon-display/latin-400.css'
import './daylight.css'

const scenes = [
  ['morning', '6:42 AM', 'Good morning.', 'I’m Nick.', 'IT Systems Engineer', '#experience'],
  ['daytime', '12:15 PM', 'Systems at', 'work.', 'View experience', '#experience'],
  ['sunset', '6:38 PM', 'The Caldor', 'Fire.', 'Read my story', '#story'],
  ['night', '10:09 PM', 'After hours,', 'I build.', 'Explore projects', '#work'],
]

function Signature() {
  return <svg className="autograph" viewBox="0 0 156 49" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 14Q28 2 24 9L3 40Q-1 46 8 34C21 18 40 2 39 6Q22 34 26 30L36 23M38 21Q28 34 37 29L44 24M42 16l1 -1M49 23C51 18 39 24 41 29Q43 32 55 22C77 1 66 1 60 11L48 31Q55 22 61 22L54 26Q55 33 68 27"/>
    <path d="M70 37L90 10M75 16C77 7 110 0 101 12Q96 21 76 24C72 25 77 21 86 21M89 28Q104 19 96 22C84 27 89 36 104 23Q101 23 101 21Q101 19 104 22L110 21Q99 34 113 27Q125 19 117 22C106 28 112 35 126 23L134 22L123 30Q140 21 129 34C113 52 106 48 125 36L150 25"/>
  </svg>
}

function Landscape() {
  return <>
    <rect width="500" height="380" fill="url(#sky)" />
    <svg className="sun" x="312" y="64" width="84" height="84" viewBox="0 0 84 84">
      <circle className="disc" cx="42" cy="42" r="36" fill="var(--sun)" />
    </svg>
    <g className="moon" fill="#fff3d6">
      <path className="disc" d="M376 59a32 32 0 1 1-32 52 30 30 0 0 0 32-52"/>
      {[[75,50],[130,113],[172,71],[244,124],[297,60],[422,143],[462,94]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2"/>)}
    </g>
    <path fill="var(--far)" d="M0 187L36 180 67 188 98 201 131 204 170 190 190 188 221 176 247 169 272 165 292 166 337 175 363 181 390 178 431 165 454 161 476 163 500 172V380H0Z"/>
    <path fill="var(--near)" d="M0 235L54 220 80 224 116 231 139 233 168 229 207 236 242 246 274 238 300 226 341 215 375 208 422 198 461 197 500 190V380H0Z"/>
  </>
}

function Studio() {
  return <svg className="studio" viewBox="-120 0 620 500" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2=".2" y2="1"><stop stopColor="var(--sky)"/><stop offset=".78" stopColor="var(--haze)"/></linearGradient>
      <path id="fir" d="M0 0Q-3 17-9 21L-5 21Q-8 28-14 31L-7 31Q-10 39-18 43L-11 43Q-14 51-22 56L-13 55Q-18 65-26 68L-15 67Q-17 76-30 82L-20 81Q-24 91-35 97L-22 96Q-25 107-39 115L-24 112Q-29 125-43 133L-16 129L-2 132V153H3V130L34 136L22 122L40 124Q28 117 23 105L34 106Q23 98 20 89L31 90Q21 83 17 74L27 75Q15 64 14 60L24 62Q16 55 11 46L18 47Q10 40 9 35L14 35L6 23L10 24Q4 16 0 0"/>
      <clipPath id="screen"><rect x="122" y="295" width="203" height="115" rx="1"/></clipPath>
    </defs>
    <g transform="translate(30 0) scale(.94 1)"><Landscape/></g>
    <g fill="var(--pine)">
      <use href="#fir" transform="translate(69 90) scale(.94 1.02)"/>
      <use href="#fir" transform="translate(111 133) scale(.72 .74)"/>
    </g>
    <path d="M0 0H32V375H500V397H0Z" fill="var(--wood)"/>
    <path d="M18 0V386H500M32 0V375H500" stroke="#381e18" strokeOpacity=".62" strokeWidth="2" fill="none"/>
    <path d="M2 0V396H500" stroke="#ffdc9a" strokeOpacity=".42" strokeWidth="3" fill="none"/>
    <path className="beam" d="M357 301L404 317L495 454H222Z" fill="#ffb635"/>
    <g fill="var(--desk)">
      <path d="M-82 474H-60V500H-82ZM438 474H457V500H438Z"/>
      <path d="M-112 457L-90 448H500V478H-112Z"/>
      <rect x="113" y="288" width="220" height="131" rx="4"/>
      <path d="M207 414H240V445H207Z"/>
      <rect x="178" y="442" width="90" height="11" rx="3"/>
      <path d="M-112 457H500V478H-112Z" fill="#000" opacity=".17"/>
    </g>
    <g clipPath="url(#screen)">
      <rect x="122" y="295" width="203" height="115" fill="#172642"/>
      <g className="wallpaper" transform="translate(122 295) scale(.41 .31)"><Landscape/></g>
      <path className="code" d="M146 315h56m9 0h8m-73 17h12m6 0h79m-97 17h62m-46 17h81m-97 17h29m8 0h60m-97 16h24" stroke="#fff7e3" strokeWidth="3"/>
      <g className="orbits" transform="rotate(-13 223 352)" fill="#fff1d0">
        <circle cx="223" cy="352" r="16" fill="#ffb339"/>
        <ellipse cx="223" cy="352" rx="88" ry="34" stroke="#fff1d0" fill="none"/>
        <ellipse cx="223" cy="352" rx="52" ry="24" stroke="#fff1d0" fill="none"/>
        <circle cx="146" cy="369" r="6"/><circle cx="282" cy="327" r="5"/>
      </g>
    </g>
    <g fill="var(--desk)">
      <path d="M420 444L472 311L401 262" stroke="var(--desk)" strokeWidth="9" fill="none"/>
      <circle cx="472" cy="311" r="10"/>
      <rect x="386" y="439" width="73" height="14" rx="6"/>
      <g transform="rotate(20 382 297)">
        <rect x="377" y="241" width="13" height="19" rx="5"/>
        <path d="M351 298Q357 253 383 250Q406 251 414 298Z"/>
        <ellipse cx="382" cy="298" rx="31" ry="5" fill="#fff4da"/>
      </g>
    </g>
    <g fill="var(--pine)">
      <path d="M1 422Q3 360-37 345M3 411Q8 377 44 348M3 411Q1 370 6 336M5 407Q16 372 49 381M1 403Q-6 368-37 388" fill="none" stroke="var(--pine)" strokeWidth="3"/>
      <path d="M4 356Q-28 349-38 307Q-2 309 4 356M-6 371Q-42 331-85 363Q-64 361-48 371Q-24 381-6 371M-9 385Q-52 366-62 424Q-51 414-40 412Q-18 408-9 385M12 372Q18 324 65 330Q34 366 12 372M19 383Q56 361 74 404Q63 399 45 398Q30 396 19 383"/>
    </g>
    <g fill="#fff0d2">
      <path d="M-25 410H28L22 457H-19Z"/>
      <path d="M57 419H95V451Q94 459 75 459Q57 458 57 453Z"/>
      <path d="M94 424Q115 426 98 446" stroke="#fff0d2" fill="none" strokeWidth="5"/>
      <ellipse cx="76" cy="419" rx="19" ry="2.5" fill="var(--desk)"/>
    </g>
  </svg>
}

export default function Daylight() {
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const pages = Array.from(root.current!.querySelectorAll('section'))
    const studio = root.current!.querySelector<SVGSVGElement>('.studio')!
    // The room fills the screen. Counter its non-uniform scaling for the sun and moon.
    function fitSky() {
      const {width, height} = studio.getBoundingClientRect()
      if (!width || !height) return
      const ratio = (width * 0.94 / 620) / (height / 500)
      studio.style.setProperty('--disc-scale', 'scale(' + Math.min(1, 1 / ratio) + ',' + Math.min(1, ratio) + ')')
    }
    let previousHeight = 0
    let previousPosition = 0
    function measure() {
      const { top, height } = pages[0].getBoundingClientRect()
      if (!height) return
      // Preserve the chapter on rotation, including when scroll anchoring runs first.
      let position = -top / height
      if (previousHeight && previousHeight !== height && previousPosition >= 0 && previousPosition <= pages.length - 1) {
        position = Math.round(previousPosition)
        window.scrollTo({top: position * height, behavior: 'instant'})
      }
      previousHeight = height
      previousPosition = position
      const progress = Math.min(pages.length - 1, Math.max(0, previousPosition))
      const current = Math.round(progress)
      setActive(current)
      pages.forEach((page, i) => {
        const delta = progress - i
        const copy = page.firstElementChild as HTMLElement
        copy.style.setProperty('--offset', i === current ? delta * height + 'px' : '0px')
      })
    }
    measure()
    fitSky()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fitSky)
    observer?.observe(studio)
    window.addEventListener('scroll', measure, {passive:true})
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [])
  return <div className="daylight" ref={root} data-scene={scenes[active][0]}>
    <div className="stage">
      <Studio/>
      <header>
        <a className="signature-link" href="#top" aria-label="Nick Perez, back to top"><Signature/></a>
        <a href="/NicholasPerezResume.pdf" target="_blank" rel="noreferrer">Résumé <ArrowUpRight aria-hidden="true"/></a>
        <a href="#contact">Contact</a>
      </header>
      <nav aria-label="Time of day">
        {scenes.map(([id,,,,label], index) => <a key={id} href={'#'+id} aria-label={id + ' — ' + label}
          title={id + ' — ' + label} aria-current={active === index ? 'step' : undefined}/>)}
      </nav>
    </div>
    {scenes.map(([id,time,first,second,label,href], index) => {
      const Heading = index ? 'h2' : 'h1'
      return <section key={id} id={id} aria-labelledby={id+'-heading'}>
        <div className={active === index ? 'current-copy' : undefined}>
          <p>{time}</p>
          <Heading id={id+'-heading'}>{first}<br/>{second}</Heading>
          <a href={href} onFocus={event => {
            if (active !== index && event.currentTarget.matches(':focus-visible')) {
              event.currentTarget.closest('section')?.scrollIntoView({behavior:'instant'})
            }
          }}>{label}{index ? <ArrowUpRight/> : <ArrowDown/>}</a>
        </div>
      </section>
    })}
  </div>
}
