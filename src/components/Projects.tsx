import ProjectPatch, {type PatchName} from './ProjectPatch'
import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Play, Plus, X } from './FieldIcons'
import { portfolioData } from '../data'

const experimentPatches: Record<string, PatchName> = {
  'AI Resume Tailor': 'resume', ListGenie: 'listing', QuestBond: 'quest',
}

const [lab, orbit] = portfolioData.projects
const projects = [
  { ...portfolioData.featuredProject, art: 'mactrace' as const, kind: 'Endpoint security',
    intro: 'See why a process was flagged on your Mac, with all event data kept on device.', action: 'View case study' },
  { ...lab, art: 'siem' as const, kind: 'Detection engineering',
    intro: 'Follow a simulated security event from collection to investigation.', action: 'View investigation' },
  { ...orbit, art: 'orbit' as const, kind: 'Simulation',
    intro: 'Build a solar system and compare how different physics solvers predict its motion.', action: 'Watch demo' },
]

function Preview({project, close}: {project: typeof projects[number], close: () => void}) {
  const modal = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = modal.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={modal} aria-labelledby="preview-title" onCancel={close}
    onClick={e => { if (e.target === modal.current) close() }}>
    <article>
      <button className="dismiss" aria-label="Close preview" onClick={close}><X /></button>
      <div className="patch-heading">
          <ProjectPatch name={project.art} />
          <div><p className="label">{project.kind}</p>
      <h2 id="preview-title">{project.title}</h2></div>
        </div>
      <p>{project.description}</p>
      {project.art === 'orbit' ?
        <video controls playsInline preload="metadata" poster="/media/orbitlab-poster.jpg" src="/media/orbitlab-demo.mp4" aria-label="OrbitLab simulation demonstration" /> :
        <img src={project.image} alt={project.imageAlt} />}
      {'highlights' in project ? <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul> :
        <p>{project.outcome}</p>}
      <a className="line" href={project.github} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight /></a>
    </article>
  </dialog>
}

export default function Projects() {
  const [active, setActive] = useState<typeof projects[number]>()
  const [showRealUi, setShowRealUi] = useState<Record<string, boolean>>({})
  const toggleView = (title: string) => {
    setShowRealUi(prev => ({ ...prev, [title]: !prev[title] }))
  }
  return <section id="work" className="wrap ruled" aria-labelledby="work-heading">
    <div className="project-heading">
      <h2 id="work-heading">Selected projects</h2>
      <a className="line" href={portfolioData.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
    </div>
    {projects.map((project,i) => {
      const isReal = !!showRealUi[project.title]
      return <article className="project" key={project.title}>
        <div>
          <div className="patch-heading">
            <ProjectPatch name={project.art} />
            <div><p className="label">0{i+1}&emsp;/&emsp;{project.kind}</p>
              <h3>{project.title}</h3></div>
          </div>
          <p>{project.intro}</p>
          <p className="stack">{project.stack.slice(0,3).join(' · ')}</p>
          <div className="actions">
            <button className="line" onClick={() => setActive(project)} aria-haspopup="dialog">
              {project.action} {project.art === 'orbit' ? <Play /> : <ArrowRight />}
            </button>
            <a className="source" aria-label={`${project.title} on GitHub`} href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
          </div>
        </div>
        <div className="project-media">
          <button className={`engraving${isReal ? ' showing-ui' : ''}`} aria-label={`Open ${project.title} preview`} aria-haspopup="dialog" onClick={() => setActive(project)}>
            <img loading="lazy" src={isReal ? project.image : `/guide/${project.art}.webp`} alt={isReal ? project.imageAlt : ''} />
          </button>
          <div className="plate-bar">
            <span className="plate-caption">Plate 0{i+1} · {isReal ? 'Live interface' : 'Field engraving'}</span>
            <button type="button" className="plate-toggle" aria-pressed={isReal} onClick={() => toggleView(project.title)}>
              {isReal ? 'Show engraving' : 'Inspect real UI'}
            </button>
          </div>
        </div>
      </article>
    })}
    <details className="extras">
      <summary><span className="line">More experiments <Plus /></span></summary>
      {portfolioData.moreProjects.map(p => <a key={p.title} href={p.github} target="_blank" rel="noreferrer">
        <ProjectPatch name={experimentPatches[p.title]} />
        <strong>{p.title}</strong><span>{p.description}</span><ArrowUpRight />
      </a>)}
    </details>
    {active && <Preview project={active} close={() => setActive(undefined)} />}
  </section>
}
