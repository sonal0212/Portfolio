import { useEffect, useRef, useState } from 'react'
import './Projects.css'
import Highlight from './Highlight'

const screenshot = (url, waitMs = 0) => {
  const wait = waitMs > 0 ? `&waitFor=${waitMs}` : ''
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800${wait}`
}

const projects = [
  {
    title: 'Model Governance Gate',
    subtitle: 'MLOps release control for model changes',
    period: '2026',
    description:
      'Every model or prompt change goes through **evaluation gates**, an **A/B significance test** against production and **two-person approval** before release. Runs are tracked in MLflow and synced to its model registry, a streaming monitor reads inference events (Kafka) and raises **drift alerts**, and **rollback is one command**. Python, FastAPI, Docker, CI on GitHub Actions; **104 tests**.',
    tags: ['Python', 'FastAPI', 'MLflow', 'Kafka', 'Drift Monitoring', 'Docker', 'CI/CD'],
    accent: '#5B2C83',
    label: '01',
    github: 'https://github.com/sonal0212/model-governance-gate',
    image: screenshot('https://github.com/sonal0212/model-governance-gate'),
  },
  {
    title: 'Governed MCP Data Server',
    subtitle: 'Secure data access for AI agents',
    period: '2026',
    description:
      'An MCP server that gives AI agents **read-only data access** with **role-based access, PII masking, SQL guardrails** and a **tamper-evident audit log**. It also discovers and classifies AI assets (agents, models, MCP tools) and keeps a **knowledge graph for impact analysis**. Python; **98 tests**.',
    tags: ['Python', 'MCP', 'RBAC', 'PII Masking', 'Audit Log', 'Docker'],
    accent: '#8A4B08',
    label: '02',
    github: 'https://github.com/sonal0212/governed-mcp-data-server',
    image: screenshot('https://github.com/sonal0212/governed-mcp-data-server'),
  },
  {
    title: 'TaskFlow AI',
    subtitle: 'Spring AI task platform',
    period: '2024 — Present',
    description:
      'A real-time task manager on Spring Boot. **Spring AI suggests and prioritises tasks**, **WebSocket (STOMP)** keeps users in sync, JWT uses short-lived access tokens with **refresh-token rotation**, and **Redis caching** takes load off PostgreSQL.',
    tags: ['Java', 'Spring Boot', 'Spring AI', 'Redis', 'WebSocket', 'JWT', 'PostgreSQL'],
    accent: '#2C4A7C',
    label: '03',
    github: 'https://github.com/sonal0212/TaskFlow-AI',
    live: 'https://taskflowwithai.netlify.app/',
    image: screenshot('https://taskflowwithai.netlify.app/'),
  },
  {
    title: 'Receipt Slayer',
    subtitle: 'OCR + LLM expense pipeline',
    period: '2026',
    description:
      '**Winner of the AI Trailblazer Hackathon** at PetroIT, built as a team. A receipt photo goes through **OCR, LLM categorisation** and a database insert, with monthly reporting and anomaly flagging on top.',
    tags: ['Claude API', 'OpenAI', 'OCR', 'Node.js', 'PostgreSQL'],
    accent: '#1A5C3A',
    label: '04',
    award: 'Hackathon Winner · ₹2 Lakh',
    github: 'https://github.com/sonal0212/Receipt-Slayer',
    live: 'https://receipt-slayer.netlify.app/',
    image: screenshot('https://receipt-slayer.netlify.app/'),
  },
]

function ProjectRow({ project, index }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const reversed = index % 2 !== 0

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('project-row--visible')
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`project-row ${reversed ? 'project-row--reversed' : ''}`}
      ref={ref}
      style={{ '--accent': project.accent, transitionDelay: `${index * 0.05}s` }}
    >
      {/* Image side */}
      <div className="project-row__image-wrap">
        <div
          className="project-row__image"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="project-row__browser-bar">
            <span /><span /><span />
            <div className="project-row__url-bar mono">
              {project.live
                ? project.live.replace('https://', '')
                : project.anchor
                  ? 'this page — § 06 ask me anything'
                  : project.github.replace('https://', '')}
            </div>
          </div>
          <div className="project-row__screen">
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
              />
            ) : (
              <div className="project-row__screen-empty">
                <span className="caveat" style={{ color: project.accent }}>{project.title}</span>
              </div>
            )}
            {project.live && (
              <a
                className={`project-row__overlay mono ${hovered ? 'project-row__overlay--show' : ''}`}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
              >
                visit live ↗
              </a>
            )}
            {project.anchor && (
              <a
                className={`project-row__overlay mono ${hovered ? 'project-row__overlay--show' : ''}`}
                href={project.anchor}
                aria-label="Jump to the voice agent on this page"
              >
                try it ↓
              </a>
            )}
          </div>
          <div className="project-row__tape" />
        </div>
      </div>

      {/* Content side */}
      <div className="project-row__content">
        <span className="project-row__label mono" style={{ color: project.accent }}>
          {project.label}
        </span>
        <h3 className="project-row__title">{project.title}</h3>
        <p className="project-row__subtitle caveat">{project.subtitle}</p>
        <span className="project-row__period mono">{project.period}</span>

        {project.award && (
          <span
            className="project-row__award mono"
            style={{ '--award-color': project.accent }}
          >
            ★ {project.award}
          </span>
        )}

        <p className="project-row__desc"><Highlight text={project.description} /></p>

        <div className="project-row__tags">
          {project.tags.map((t) => (
            <span key={t} className="project-tag mono">{t}</span>
          ))}
        </div>

        <div className="project-row__links">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-row__link mono"
          >
            GitHub ↗
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-row__link project-row__link--live mono"
              style={{ color: project.accent, borderColor: project.accent }}
            >
              Live site ↗
            </a>
          )}
          {project.anchor && (
            /* Same-page jump — no new tab, the agent is right below. */
            <a
              href={project.anchor}
              className="project-row__link project-row__link--live mono"
              style={{ color: project.accent, borderColor: project.accent }}
            >
              {project.anchorLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const headingRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) headingRef.current?.classList.add('visible')
      },
      { threshold: 0.2 }
    )
    if (headingRef.current) observer.observe(headingRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects">
      <div className="container">
        <div className="fade-in" ref={headingRef}>
          <p className="section-stamp">§ 03 — Things I Built</p>
          <h2 className="section-title">Projects I'm <em>proud of.</em></h2>
          <p className="projects__intro">
            Most of my production work lives behind company walls. These are the
            ones I can show you, with code, tests and CI.
          </p>
        </div>

        <div className="projects__list">
          {projects.map((p, i) => (
            <ProjectRow key={i} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
