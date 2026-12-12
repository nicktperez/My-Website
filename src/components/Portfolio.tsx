import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Monitor,
  Settings,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { portfolioData } from '../data';
import Daylight from './Daylight';

import './portfolio.css';

const resumeUrl = '/NicholasPerezResume.pdf';
const linkedInUrl = 'https://www.linkedin.com/in/nicholas-perez-47748773/';

const capabilities = [
  {
    title: 'Endpoints',
    icon: Monitor,
    items: 'macOS, Windows, Jamf, Intune, device provisioning, and encryption baselines.',
  },
  {
    title: 'Identity',
    icon: UserRound,
    items: 'Entra ID, Okta, Microsoft 365, Google Workspace, SSO, MFA, and lifecycle automation.',
  },
  {
    title: 'Automation',
    icon: Settings,
    items: 'Bash, PowerShell, Python, Jamf policies, provisioning scripts, and repeatable workflows.',
  },
  {
    title: 'Security',
    icon: ShieldCheck,
    items: 'Endpoint telemetry, Elastic Stack SIEM, Sysmon hunting, and incident response.',
  },
];

const caldorStoryParagraphs = [
  'When the Caldor Fire started, I was working in El Dorado County’s central IT department. A lot of county employees lived nearby, in little country homes out in the woods. They were at work when the evacuation orders started coming in.',
  'Almost immediately, half the staff around us had to leave. They raced home on back roads to get their loved ones, their pets, and whatever valuables they could grab. These were our coworkers and friends, suddenly trying to get their families away from a rapidly growing fire.',
  'I didn’t live in the county, so my home wasn’t under evacuation. I stayed and worked.',
  'People still needed emergency services. They still needed their SNAP benefits. The animal shelter was working overtime. The county staff keeping those services running needed to log in, access their files, and use their systems.',
  'As roads closed and South Lake Tahoe evacuated, people scattered to hotels, relatives’ homes, and places outside the county. But many still had to work. Our team built temporary office spaces where displaced staff could connect to the county network, print, and keep doing their jobs. We also set up Wi-Fi and printing at shelters so evacuated residents could take care of basic things while they were away from home.',
  'For seven or eight weeks, I went into the office with smoke hanging in the hallways. Some days meant keeping existing systems running. Other days meant setting up another temporary environment because the situation had changed again.',
  'Then, partway through the fire, a bulldozer working on a firebreak cut the network connection to South Lake Tahoe. The servers and files there became unreachable.',
  'Once it was safe enough to travel, we got a special permit to drive into the evacuated area. With fire conditions still around us, we worked to restore a connection back to Placerville so staff could access those files again.',
  'Eventually, people started going home. They picked up their pets from the shelters and returned to their communities. Some had lost their homes.',
  'I was one person on a team, surrounded by people working hard to take care of each other. I’m glad I could be part of that. I helped keep things working while a community held itself together.',
];

const compactProjects = [
  {
    title: portfolioData.featuredProject.title,
    description: portfolioData.featuredProject.description,
    stack: portfolioData.featuredProject.stack.join(' · '),
    github: portfolioData.featuredProject.github,
  },
  ...portfolioData.projects.map((project) => ({
    title: project.title,
    description: project.description,
    stack: project.stack.join(' · '),
    github: project.github,
  })),
  ...portfolioData.moreProjects,
];

export default function Portfolio() {

  const [copyStatus, setCopyStatus] = useState('');
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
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

  return (
    <div className="pf-site" id="top">
      <a className="skip-link" href="#experience">Skip to experience</a>

      <main id="main-content">
        <Daylight />
        <nav className="portfolio-index" aria-label="Portfolio">
          <a href="#top">Nick Perez ↑</a>
          <a href="#experience">Experience</a>
          <a href="#story">Story</a>
          <a href="#capabilities">Skills</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        {/* Career experience first: scannable, with dates and real impact immediately visible */}
        <section className="pf-section" id="experience" aria-labelledby="experience-heading">
          <div className="pf-container">
            <div className="pf-section-header">
              <h2 id="experience-heading">Experience</h2>
              <p className="pf-section-intro">
                From startup support to county infrastructure, I’ve helped people stay connected through migrations, evacuations, and everyday IT issues.
              </p>
            </div>

            <div className="pf-role-list">
              {portfolioData.experience.slice(0, 3).map((role) => (
                <article className="pf-role" key={`${role.company}-${role.period}`}>
                  <div className="pf-role-meta">
                    <p className="pf-role-period">{role.period}</p>
                    <h3>{role.company}</h3>
                    <p className="pf-role-title">{role.role}</p>
                  </div>
                  <div>
                    <ul className="pf-role-highlights">
                      {role.highlights.slice(0, 2).map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    {role.highlights.length > 2 && (
                      <details className="pf-details pf-role-more">
                        <summary>More about this role</summary>
                        <ul className="pf-role-highlights">
                          {role.highlights.slice(2).map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <details className="pf-details pf-earlier-roles">
              <summary>Earlier roles at SBM Management Services and Geek Squad (2015 to 2020)</summary>
              <div className="pf-role-list pf-role-list-earlier">
                {portfolioData.experience.slice(3).map((role) => (
                  <article className="pf-role" key={`${role.company}-${role.period}`}>
                    <div className="pf-role-meta">
                      <p className="pf-role-period">{role.period}</p>
                      <h3>{role.company}</h3>
                      <p className="pf-role-title">{role.role}</p>
                    </div>
                    <ul className="pf-role-highlights">
                      {role.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </details>
          </div>
        </section>

        {/* Full-bleed dark editorial interlude: Caldor Fire */}
        <section className="pf-story-band" id="story" aria-labelledby="story-heading">
          <div className="pf-container">
            <div className="pf-story-layout">
              <div className="pf-story-lead">
                <h2 id="story-heading">Keeping county systems running through the Caldor Fire</h2>
                <p>
                  When wildfire evacuation orders reached El Dorado County offices, half our coworkers had to leave immediately to get their families and pets out of danger. My home wasn’t under evacuation, so I stayed and worked with our team for seven to eight weeks to keep emergency services, benefits, temporary offices, and shelter networks online.
                </p>
              </div>

              <details className="pf-details pf-details-dark">
                <summary>Read the full story</summary>
                <div className="pf-story-body">
                  {caldorStoryParagraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* Capabilities and education */}
        <section className="pf-section pf-section-subtle" id="capabilities" aria-labelledby="capabilities-heading">
          <div className="pf-container">
            <div className="pf-section-header">
              <h2 id="capabilities-heading">What I work with</h2>
            </div>

            <div className="pf-capabilities-grid">
              {capabilities.map((cap) => (
                <div className="pf-capability" key={cap.title}>
                  <cap.icon className="pf-capability-icon" size={20} strokeWidth={1.75} aria-hidden="true" />
                  <h3>{cap.title}</h3>
                  <p>{cap.items}</p>
                </div>
              ))}
            </div>

            <div className="pf-education">
              {portfolioData.education.map((edu) => (
                <div key={edu.school}>
                  <h3>{edu.degree}</h3>
                  <p className="pf-meta">
                    {edu.school}
                    {'extras' in edu && edu.extras ? ` · ${edu.extras}` : ''}
                    {'status' in edu && edu.status ? ` · ${edu.status}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Secondary compact projects index */}
        <section className="pf-section" id="work" aria-labelledby="work-heading">
          <div className="pf-container">
            <div className="pf-section-header pf-section-header-split">
              <div>
                <h2 id="work-heading">Projects &amp; experiments</h2>
                <p className="pf-section-intro">
                  Explore my security labs, simulations, and apps on GitHub.
                </p>
              </div>
              <a className="pf-inline-link" href={portfolioData.github} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />
                View GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="pf-repo-list">
              {compactProjects.map((project) => (
                <a
                  className="pf-repo-row"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  key={project.title}
                >
                  <div className="pf-repo-main">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="pf-repo-stack">{project.stack}</span>
                  <ArrowUpRight className="pf-repo-arrow" size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Focused direct contact */}
        <section className="pf-section pf-section-subtle pf-contact" id="contact" aria-labelledby="contact-heading">
          <div className="pf-container pf-contact-inner">
            <div className="pf-contact-copy">
              <h2 id="contact-heading">Get in touch</h2>
              <p>
                If you want to talk about an IT systems engineering role, infrastructure work, or just say hello, send me an email.
              </p>
              <a className="pf-primary-cta" href={`mailto:${portfolioData.email}`}>
                <Mail size={17} aria-hidden="true" />
                Email {portfolioData.email}
              </a>
            </div>

            <div className="pf-contact-links">
              <button className="pf-utility-action" type="button" onClick={handleCopyEmail}>
                {copyStatus === 'Email copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                <span>{copyStatus === 'Email copied' ? 'Email copied' : 'Copy email address'}</span>
              </button>
              {copyStatus && copyStatus !== 'Email copied' && (
                <label className="pf-manual-copy">
                  {copyStatus}
                  <input readOnly value={portfolioData.email} onFocus={event => event.target.select()} />
                </label>
              )}
              <a className="pf-utility-action" href={linkedInUrl} target="_blank" rel="me noreferrer">
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="pf-utility-action" href={portfolioData.github} target="_blank" rel="noreferrer">
                <Github size={17} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="pf-utility-action" href={resumeUrl} target="_blank" rel="noreferrer">
                <FileText size={17} aria-hidden="true" />
                <span>View résumé (PDF)</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="sr-only" role="status" aria-live="polite">{copyStatus}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="pf-footer">
        <div className="pf-container pf-footer-inner">
          <a className="pf-footer-top" href="#top">
            Nicholas Perez
            <ArrowUp size={15} aria-hidden="true" />
          </a>
          <p>IT Systems Engineer · Sacramento, CA</p>
          <p className="pf-footer-year">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
