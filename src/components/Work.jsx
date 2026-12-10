import { useEffect, useRef } from 'react'
import './Work.css'

const experience = [
  {
    role: 'Software Engineer',
    company: 'PetroIT Software Solutions',
    location: 'Gurugram, India',
    period: 'Feb 2024 — Present',
    current: true,
    /* Title stays generic to match the résumé; the agentic AI positioning is
       carried by the tagline and bullets instead. Progression line keeps the
       two promotions visible without splitting the span into three cards. */
    progression: 'Software Developer Intern → Associate Developer → Software Engineer',
    bullets: [
      'Own the architecture and buildout of Mozaic, a multitenant SaaS platform on Java (Spring Boot), microservices, and PostgreSQL — built for 1M+ request traffic while preserving modular architecture and system reliability.',
      'Designed and built Kalp, a production MCP (Model Context Protocol) server embedded in Mozaic, publishing 15 tools across six specialised agents — reporting, analysis, form-fill, document-linking, LOV management, and extraction — with tool-calling, persisted chat memory, and streaming responses.',
      'Implemented multi-provider LLM routing (Claude, GPT, Ollama, DeepSeek, NVIDIA NIM, OpenRouter) through a custom ModelRouter, plus a pgvector-backed RAG and document-fingerprinting pipeline, shipped via Docker and Jenkins with JWT/OAuth2-secured endpoints for external clients.',
      'Fine-tuning Qwen3-VL with LoRA for document AI (classification, splitting, field extraction), training on human-verified and human-corrected outputs; the tuned model ships only if it beats the current model in a blind test.',
      'Designed a multi-agent knowledge-bot architecture — each agent scoped to its own domain, tools, and data behind a shared orchestration layer, with least-privilege tool access enforced at the middleware layer and shared vector memory for secure cross-agent knowledge sharing.',
      'Built a secure RBAC framework with Spring Security handling permission edge cases and auth failures across multi-tenant services; cut security-related support tickets by 25% while holding SonarQube quality at 95%.',
      'Indexed and tuned 20+ PostgreSQL queries, cutting response times by 40%; automated build and deploy pipelines on GitHub Actions and AWS (EC2, S3).',
      'Authored and presented an AI adoption roadmap and governance plan to engineering leadership, translating technical capability into a business-readable strategy with a 30/60/90-day rollout plan.',
      'Tracked and triaged issues through SIT, UAT, and performance testing in an Agile team, and reviewed the Angular components consuming our REST APIs.',
      'Started as an intern: integrated ApexCharts for interactive data visualisation (bar, line, pie, area) replacing static CSV exports, and built 20+ responsive, accessible UI components alongside UI/UX designers.',
    ],
    tags: ['Java 21', 'Spring Boot', 'Microservices', 'MCP', 'LangGraph', 'pgvector', 'RAG', 'Qwen3-VL', 'LoRA', 'PostgreSQL', 'Spring Security', 'Docker', 'Jenkins', 'AWS', 'SonarQube'],
  },
]

/* Client / platform work worth calling out separately from the role itself. */
const engagements = [
  {
    name: 'Flight61',
    client: 'Chimes Aviation Academy',
    tagline: 'Aviation safety & pilot-training analytics',
    docs: 'https://github.com/sonal0212/flight61-safety-analytics',
    bullets: [
      'Built the real-time telemetry ingestion service (event state machine, retries with backoff, dead-letter queue, circuit breaker, poller for missed logs) that feeds per-second flight data into the team\'s ~19-rule safety engine.',
      'Built WhatsApp and email alerting with role-based routing and delivery-status webhooks, and fixed a debrief-timeline crash with a regression test that replays redacted real data.',
      'Built the first version of “Ask Flight61”, a Claude-powered assistant answering natural-language questions over a read-only database view.',
    ],
    tags: ['Java', 'Spring Boot', 'Spring Retry', 'PostgreSQL', 'MySQL', 'Claude API', 'WhatsApp Cloud API'],
  },
  {
    name: 'Anuvaad',
    client: 'PetroIT',
    tagline: 'AI-powered translation-management platform',
    docs: 'https://github.com/sonal0212/anuvaad-translation-platform',
    bullets: [
      'Main developer: built a translation chain across self-hosted LLMs (Mistral, Llama, Gemma, GPT-OSS) with a validator that catches prompt leakage, script errors and entity damage, per-provider rate limits and a circuit breaker.',
      'Added a work-stealing batch queue, a database-backed retry queue, idempotent chunked imports, an async external API with webhooks, RBAC, approval workflows, and real-time SSE progress.',
    ],
    tags: ['Node.js', 'TypeScript', 'Express', 'React', 'PostgreSQL', 'Multi-LLM', 'SSE', 'RBAC', 'Webhooks'],
  },
  {
    name: 'Verifyd',
    client: 'PetroIT',
    tagline: 'Pipeline-integrity (TVC) data platform',
    docs: 'https://github.com/sonal0212/verifyd-pipeline-integrity-platform',
    bullets: [
      'Worked on ingestion of CSV, Excel, MS Access and Esri Geodatabase data into a governed data model, transformed by a configurable chain of ~20 data transformers.',
      'Worked on data quality and compliance: validation processors, domain constraints and audit trails producing TVC (Traceable, Verifiable, Complete) gap reports, plus document AI (split, classify, extract, link) with human review.',
    ],
    tags: ['Java', 'Spring Boot', 'Python', 'PostgreSQL', 'pgvector', 'MCP', 'Document AI'],
  },
  {
    name: 'Proost',
    client: 'PetroIT',
    tagline: 'Multi-tenant B2B distribution SaaS',
    docs: 'https://github.com/sonal0212/proost-platform',
    bullets: [
      'Built the prototype-to-PostgreSQL migration service (dependency-ordered, dry-run, per-table reports) that rebuilt ~99.95% of rows across 73 tables.',
      'Built the first idempotent accounting-sync voucher queue, data-quality import pipelines, and schema-driven LLM document extraction with human review.',
    ],
    tags: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'Node.js', 'LLM Extraction', 'MCP'],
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
