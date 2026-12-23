import ValleyMotion from './ValleyMotion'
import { useEffect, useRef, useState } from 'react'
import { Trail, Dividers, Document, Envelope, Journal, Tools, Summit, ArrowDown, ArrowUp, ArrowUpRight, Check, ChevronDown, Copy, Lantern, Menu, Plus, SunIcon, X } from './FieldIcons'
import { portfolioData } from '../data'
import Signature from './Signature'
import Projects from './Projects'
import { caldorStoryParagraphs } from './story'
import { useLandscapeMotion } from './useLandscapeMotion'
import './portfolio.css'
import { Waypoint } from './CareerTrail'

const resumeUrl = '/NicholasPerezResume.pdf'
const linkedInUrl = 'https://www.linkedin.com/in/nicholas-perez-47748773/'
const skills = [
  ['Endpoints', 'Jamf, Intune, macOS, Windows'],
  ['Identity', 'Entra ID, Okta, Microsoft 365, Google Workspace'],
  ['Automation', 'Bash, PowerShell, Python'],
  ['Security', 'Elastic Stack, Sysmon, incident response'],
]
const summaries = [
  'I manage access and applications for county staff and contracted providers.',
  'I automated Mac provisioning and compliance checks with Bash and Jamf.',
  'I helped lead a countywide move to Microsoft 365.',
]
function Header({dusk, onToggleDusk}: {dusk: boolean, onToggleDusk: () => void}) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap mast">
      <a href="#top" aria-label="Nick Perez, back to top" onClick={() => setOpen(false)}><Signature /></a>
      <div className="mast-controls">
        <button type="button" className="theme-toggle" aria-pressed={dusk}
          aria-label={dusk ? 'Switch to daylight mode' : 'Switch to dusk campfire mode'}
          title={dusk ? 'Daylight mode' : 'Dusk campfire mode'}
          onClick={onToggleDusk}>
          {dusk ? <SunIcon /> : <Lantern />}
        </button>
        <button ref={toggle} className="menu" aria-expanded={open} aria-controls="navigation"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Portfolio" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="#experience"><Trail />Experience</a>
          <a href="#story" className="mobile-link"><Journal />Field notes</a>
          <a href="#capabilities" className="mobile-link"><Tools />Skills</a>
          <a href="#work"><Dividers />Projects</a>
          <a href={resumeUrl} target="_blank" rel="noreferrer"><Document />Résumé <ArrowUpRight /></a>
          <a href="#contact"><Envelope />Contact</a>
        </nav>
      </div>
    </div>
  </header>
}

function Hero({dusk}: {dusk: boolean}) {
  return <section className="hero" aria-labelledby="intro">
    <div className="valley">
      <picture>
        <source media="(max-width: 700px)" srcSet={dusk ? '/guide/mobile-night.webp' : '/guide/mobile.webp'} />
        <img fetchPriority="high" src={dusk ? '/guide/hero-night.webp' : '/guide/hero.webp'} alt="" />
      </picture>
      <ValleyMotion />
    </div>
    <div className="wrap intro">
      <p className="label">Sacramento, CA</p>
      <h1 id="intro">Nick Perez</h1>
      <p className="profession">IT Systems Engineer</p>
      <p className="lede">A decade of supporting people and building tools across Northern California.</p>
      <div className="actions">
        <a className="line" href="#experience">Experience <ArrowDown /></a>
        <a className="line" href="#work">Selected projects <ArrowDown /></a>
      </div>
    </div>
    <svg className="compass" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="currentColor" textAnchor="middle" fontSize="14" fontWeight="bold">
        <text x="50" y="13">N</text><text x="50" y="97">S</text>
        <text x="9" y="55">W</text><text x="92" y="55">E</text>
      </g>
      <g className="needle" stroke="currentColor" strokeWidth=".85">
        {[0,90,180,270].map(angle => <g key={angle} transform={`rotate(${angle} 50 50)`}>
          <path fill="none" d="M50 50L45 45L50 17L55 45ZM44 48L33 33L48 44"/>
          <path fill="currentColor" d="M50 50V17L55 45Z"/>
        </g>)}
      </g>
    </svg>
  </section>
}

function Story() {
  return <section id="story" className="wrap ruled" aria-labelledby="story-heading">
    <details>
      <summary className="story-intro">
        <span className="label">Field notes&emsp;/&emsp;01</span>
        <h2 id="story-heading">Keeping a county connected</h2>
        <span className="location">El Dorado County · Caldor Fire, 2021</span>
        <img src="/guide/fire.webp" alt="" width="780" height="208" />
        <span className="line closed-copy">Read the story <ArrowUpRight /></span>
        <span className="line open-copy">Close story <ArrowUp /></span>
      </summary>
      <div className="story-body">
        <aside><span className="label">August 2021</span><img loading="lazy" src="/guide/radio.webp" alt="" width="410" height="274" /></aside>
        <div>
          {caldorStoryParagraphs.map((paragraph,i) => <div key={paragraph}>
            {i === 6 && <img loading="lazy" src="/guide/ridge.webp" alt="" width="872" height="580" />}
            <p>{paragraph}</p>
          </div>)}
          <button className="line" onClick={event => {
            const story = event.currentTarget.closest('details')!
            story.open = false
            story.querySelector('summary')?.focus({preventScroll: true})
            story.scrollIntoView({block:'start'})
          }}>Close story <ArrowUp /></button>
        </div>
      </div>
    </details>
  </section>
}

const stops = ['summit','launch','radio','headset','star','wrench'] as const

function Career() {
  return <section id="experience" className="wrap ruled" aria-labelledby="experience-heading">
    <div className="range">
      <svg className="topo-contours" viewBox="0 0 720 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M90 220 C175 160, 260 190, 355 128 C445 70, 560 110, 720 28" opacity=".28"/>
          <path d="M135 220 C215 168, 295 196, 385 138 C470 84, 578 122, 720 48" opacity=".36"/>
          <path d="M180 220 C255 178, 330 202, 415 148 C495 98, 595 134, 720 68" opacity=".44"/>
          <path d="M225 220 C295 186, 365 208, 445 158 C520 112, 615 146, 720 88" opacity=".52"/>
          <path d="M275 220 C340 194, 405 212, 480 168 C550 128, 635 158, 720 110" opacity=".42"/>
          <path d="M330 220 C390 200, 448 214, 518 178 C582 144, 656 170, 720 132" opacity=".34"/>
          <path d="M390 220 C442 204, 495 216, 558 188 C614 162, 674 182, 720 156" opacity=".24"/>
          <path d="M475 24 C535 12, 608 32, 680 12 C700 6, 712 4, 720 2" strokeDasharray="4 6" opacity=".45"/>
        </g>
        <g fill="currentColor" fontFamily="'Courier New', monospace" fontSize="11" letterSpacing="2" opacity=".55">
          <text x="536" y="64">ELEV. 1,870 FT</text>
          <text x="614" y="138">38°43′N</text>
        </g>
      </svg>
      <h2 id="experience-heading">Experience</h2>
      <a className="line" href={resumeUrl} target="_blank" rel="noreferrer">View résumé <ArrowUpRight /></a>
    </div>
    <div className="stats">
      <p><strong>180</strong>Staff and providers supported</p>
      <p><strong>13</strong>Startups supported</p>
      <p><strong>40%+</strong>Less repetitive IT work</p>
    </div>
    <div className="career-map">
      {portfolioData.experience.slice(0,3).map((job,i) =>
        <div className="stop" key={job.period}>
          <Waypoint symbol={stops[i]} />
          <details className="role">
            <summary>
              <span className="label">{job.period}</span>
              <span className="job"><strong>{job.company.replace('County of El Dorado - ', 'El Dorado County\u00A0· ')}</strong>
                <span>{job.role}</span>{summaries[i]}</span>
              <ChevronDown />
            </summary>
            <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          </details>
        </div>
      )}
      <details className="earlier">
        <summary className="stop">
          <Waypoint symbol="sign" />
          <span className="line">Earlier roles <Plus /></span>
        </summary>
        {portfolioData.experience.slice(3).map((job,i) => <article className="stop" key={job.period}>
          <Waypoint symbol={stops[i+3]} />
          <p className="label">{job.period}</p>
          <div className="job"><h3>{job.company}</h3><span>{job.role}</span>
            <ul>{job.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>)}
      </details>
    </div>
  </section>
}

function Skills() {
  return <section id="capabilities" className="wrap ruled" aria-labelledby="capabilities-heading">
    <h2 id="capabilities-heading">What I work with</h2>
    <div className="skills">
      {skills.map(([title,list]) => <div key={title}>
        <img loading="lazy" src={`/guide/${title.toLowerCase()}.webp`} alt="" />
        <h3>{title}</h3><p>{list}</p>
      </div>)}
    </div>
    <div className="education">
      {portfolioData.education.map(edu => <div key={edu.school}>
        <h3>{edu.degree}</h3>
        <p>{edu.school} · {edu.extras || edu.status}</p>
      </div>)}
    </div>
  </section>
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const [lakeLoaded, setLakeLoaded] = useState(false);
  const lakeRef = useRef<HTMLImageElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (lakeRef.current?.complete && lakeRef.current.naturalWidth > 0) {
      setLakeLoaded(true);
    }
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopyStatus('Email copied');
      copyTimerRef.current = setTimeout(() => setCopyStatus(''), 2500);
    } catch {
      setCopyStatus('Select the address to copy it');
    }
  };
  return <section id="contact" className={lakeLoaded ? 'lake-ready' : undefined} aria-labelledby="contact-heading">
    <img ref={lakeRef} className="lake" loading="lazy" src="/guide/lake.webp" alt="" width="1774" height="887"
      onLoad={() => setLakeLoaded(true)} />
    <div className="wrap">
      <p className="label">Sacramento, CA</p>
      <h2 id="contact-heading">Get in touch.</h2>
      <p className="invitation">Have an IT role in mind, a project to share, or a question about my work?</p>
      <div className="email">
        <div className="email-row">
          <a className="line" href={`mailto:${portfolioData.email}`}>{portfolioData.email} <ArrowUpRight /></a>
          <button type="button" aria-label="Copy email address" title="Copy email address" onClick={handleCopyEmail}>
            {copyStatus === 'Email copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <span role="status">{copyStatus}</span>
      </div>
      {copyStatus && copyStatus !== 'Email copied' && <input aria-label={copyStatus} readOnly value={portfolioData.email} onFocus={event => event.target.select()} />}
      <div className="actions">
        <a className="line" href={linkedInUrl} target="_blank" rel="me noreferrer">LinkedIn <ArrowUpRight /></a>
        <a className="line" href={portfolioData.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
        <a className="line" href={resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight /></a>
      </div>
    </div>
  </section>
}

export default function Portfolio() {
  const [dusk, setDusk] = useState(() => {
    try { return localStorage.getItem('field-guide-theme') === 'dusk' } catch { return false }
  })
  useLandscapeMotion()
  useEffect(() => {
    document.documentElement.dataset.theme = dusk ? 'dusk' : 'daylight'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', dusk ? '#0d1c15' : '#fcedd6')
    try { localStorage.setItem('field-guide-theme', dusk ? 'dusk' : 'daylight') } catch { /* ignore */ }
  }, [dusk])
  return <div id="top">
    <a className="skip-link" href="#experience">Skip to experience</a>
    <Header dusk={dusk} onToggleDusk={() => setDusk(v => !v)} />
    <main>
      <Hero dusk={dusk} />
      <Story />
      <Career />
      <Skills />
      <Projects />
      <Contact />
    </main>
    <footer><div className="wrap">
      <a href="#top" aria-label="Nicholas Perez"><Signature /></a>
      <small>© {new Date().getFullYear()} Nicholas Perez</small>
      <a href="#top">Back to top <Summit /></a>
    </div></footer>
  </div>
}
