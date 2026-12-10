import { useEffect, useRef } from 'react'
import './Work.css'

const experience = [
  {
    role: 'Software Engineer – AI & Backend',
    company: 'PetroIT Software Solutions',
    location: 'Gurugram, India',
    period: 'Feb 2024 — Present',
    current: true,
    progression: 'Software Developer Intern → Associate Developer → Software Engineer',
    bullets: [
      'Built Kalp, a production MCP server (Java, Spring AI) that lets AI assistants work inside a multitenant SaaS platform through 15 tools across six agents (reporting, form filling, document linking, extraction), secured with JWT/OAuth2 and shipped with Docker and Jenkins.',
      'Built multi-model LLM routing (Claude, GPT, Ollama, DeepSeek) and RAG over PostgreSQL pgvector so answers are grounded in company documents.',
      'Building the fine-tuning pipeline for a document-extraction model (Qwen3-VL 8B, LoRA, PyTorch/ms-swift): PDF-to-image ingestion, human-verified datasets split by document to prevent leakage, training with checkpoints and resume, and field-level evaluation against the current model; 278 unit tests run without a GPU.',
      'Designed its deployment on an internal NVIDIA GPU server: separate Docker containers for training and vLLM serving, reachable only through the AI gateway, with a go/no-go gate and the current model kept as fallback.',
      'Worked on a self-hosted AI platform on Kubernetes: API gateway for models, PII redaction and an evaluation gate that tests every model swap before release.',
      'Tuned 20+ PostgreSQL queries to keep a SaaS platform under 100 ms; set up Prometheus/Grafana monitoring and CI/CD with GitHub Actions, Jenkins and AWS (EC2, S3); review code for the team.',
    ],
    tags: ['Java', 'Spring Boot', 'Spring AI', 'Python', 'PyTorch', 'vLLM', 'MCP', 'RAG', 'pgvector', 'Docker', 'Kubernetes', 'AWS'],
  },
]

/* Systems built inside the role above. */
const engagements = [
  {
    name: 'Anuvaad',
    client: 'PetroIT',
    tagline: 'LLM translation platform — main developer',
    docs: 'https://github.com/sonal0212/anuvaad-translation-platform',
    bullets: [
      'LLM translation chain across self-hosted models with output validation, per-provider rate limits and a circuit breaker.',
      'Work-stealing batch queue, database-backed retry queue, async external API with webhooks, RBAC and approval workflows.',
    ],
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'LLMs', 'Webhooks'],
  },
  {
    name: 'Flight61',
    client: 'Chimes Aviation Academy',
    tagline: 'Event-driven telemetry ingestion and AI assistant',
    docs: 'https://github.com/sonal0212/flight61-safety-analytics',
    bullets: [
      'Telemetry ingestion service with a state machine, retries with backoff, dead-letter queue and circuit breaker, feeding the flight-safety rules engine.',
      'WhatsApp/email alerting and a Claude-based Q&A assistant over a read-only database view.',
    ],
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Claude API'],
  },
  {
    name: 'Verifyd',
    client: 'PetroIT',
    tagline: 'Document AI for regulated pipeline records',
    docs: 'https://github.com/sonal0212/verifyd-pipeline-integrity-platform',
    bullets: [
      'Pipelines that split, classify and extract fields from scanned documents and link them to asset records, with human review of low-confidence results.',
    ],
    tags: ['Python', 'Java', 'pgvector', 'MCP', 'Document AI'],
  },
]

const education = {
  degree: 'Bachelor of Engineering in Computer Science',
  institution: 'Chandigarh University',
  location: 'Mohali, India',
  period: 'Aug 2020 — Jul 2024',
}

function WorkCard({ job, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('work-card--visible')
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="work-card"
      ref={ref}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="work-card__line" />
      <div className="work-card__dot" />

      <div className="work-card__body">
        <div className="work-card__header">
          <div>
            <h3 className="work-card__role">{job.role}</h3>
            <p className="work-card__company">
              {job.company}
              <span className="work-card__location mono"> — {job.location}</span>
            </p>
            {job.progression && (
              <p className="work-card__progression caveat">{job.progression}</p>
            )}
          </div>
          <div className="work-card__period-wrap">
            <span className="work-card__period mono">{job.period}</span>
            {job.current && (
              <span className="work-card__badge mono">current</span>
            )}
          </div>
        </div>

        <ul className="work-card__bullets">
          {job.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <div className="work-card__tags">
          {job.tags.map((t) => (
            <span key={t} className="work-tag mono">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Work() {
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
    <section id="work">
      <div className="container">
        <div className="fade-in" ref={headingRef}>
          <p className="section-stamp">§ 02 — Work History</p>
          <h2 className="section-title">Where I've <em>worked.</em></h2>
          <p className="work__intro">
            Two years at the same company — intern to Software Engineer, two promotions. Here's what I built.
          </p>
        </div>

        <div className="work__timeline">
          {experience.map((job, i) => (
            <WorkCard key={i} job={job} index={i} />
          ))}

          {/* Platform / client engagements built inside the role above */}
          <div className="work-card work-card--engagements work-card--visible">
            <div className="work-card__line" />
            <div className="work-card__dot work-card__dot--engagement" />
            <div className="work-card__body">
              <p className="work-card__engagement-label mono">platforms built</p>
              <div className="work__engagements">
                {engagements.map((e) => (
                  <div key={e.name} className="engagement">
                    <div className="engagement__head">
                      <h4 className="engagement__name">{e.name}</h4>
                      <span className="engagement__client mono">
                        {e.client}
                        {e.docs && (
                          <>
                            {' · '}
                            <a href={e.docs} target="_blank" rel="noopener noreferrer">
                              docs ↗
                            </a>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="engagement__tagline caveat">{e.tagline}</p>
                    <ul className="work-card__bullets">
                      {e.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                    <div className="work-card__tags">
                      {e.tags.map((t) => (
                        <span key={t} className="work-tag mono">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Education card */}
          <div className="work-card work-card--edu work-card--visible">
            <div className="work-card__line work-card__line--last" />
            <div className="work-card__dot work-card__dot--edu" />
            <div className="work-card__body">
              <div className="work-card__header">
                <div>
                  <h3 className="work-card__role">{education.degree}</h3>
                  <p className="work-card__company">
                    {education.institution}
                    <span className="work-card__location mono"> — {education.location}</span>
                  </p>
                </div>
                <span className="work-card__period mono">{education.period}</span>
              </div>
              <p className="work-card__edu-note caveat">
                Graduated with a strong CS foundation — data structures, OS, databases, and beyond.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
