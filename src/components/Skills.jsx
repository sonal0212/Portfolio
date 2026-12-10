import { useEffect, useRef } from 'react'
import './Skills.css'

const skillGroups = [
  {
    category: 'Backend',
    icon: '{ }',
    color: '#2C4A7C',
    skills: ['Java · Spring Boot', 'Spring Security · Spring AI', 'Python · FastAPI', 'TypeScript · Node.js', 'SQL · PostgreSQL', 'REST APIs · Microservices', 'Event-driven (Kafka, webhooks)'],
  },
  {
    category: 'GenAI & ML',
    icon: '✦',
    color: '#C0392B',
    skills: ['PyTorch · LoRA (ms-swift)', 'vLLM serving', 'LLM orchestration & routing', 'RAG', 'AI agents · MCP', 'Vector search (pgvector, Qdrant)', 'LangChain'],
  },
  {
    category: 'MLOps & Reliability',
    icon: '⚙',
    color: '#5B2C83',
    skills: ['MLflow', 'Evaluation gates · A/B tests', 'Drift monitoring · Rollback', 'Retries · Circuit breakers · DLQs', 'Prometheus · Grafana'],
  },
  {
    category: 'Cloud & Security',
    icon: '◈',
    color: '#1A5C3A',
    skills: ['AWS (EC2, S3)', 'Docker · NVIDIA GPU containers', 'Kubernetes', 'CI/CD (GitHub Actions, Jenkins)', 'API gateway', 'JWT / OAuth2 · RBAC', 'PII masking · Audit logs'],
  },
]

function SkillGroup({ group, index }) {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.classList.add('skill-group--visible')
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="skill-group"
      ref={ref}
      style={{
        '--group-color': group.color,
        transitionDelay: `${index * 0.08}s`,
      }}
    >
      <div className="skill-group__band" />
      <div className="skill-group__header">
        <div className="skill-group__title">
          <span className="skill-group__icon">{group.icon}</span>
          <h3 className="skill-group__category mono">{group.category}</h3>
        </div>
        <span className="skill-group__count caveat">{group.skills.length}</span>
      </div>
      <div className="skill-group__pills">
        {group.skills.map((skill, idx) => (
          <span
            key={skill}
            className="skill-pill"
            style={{ '--pill-i': idx }}
          >
            {skill}
          </span>
        ))}
      </div>
      <span className="skill-group__corner" aria-hidden="true" />
    </div>
  )
}

export default function Skills() {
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
    <section id="skills">
      <div className="container">
        <div className="fade-in" ref={headingRef}>
          <p className="section-stamp">§ 04 — Technical Skills</p>
          <h2 className="section-title">The <em>toolkit.</em></h2>
          <p className="skills__intro">
            What I use in production, and nothing I can't talk through in an interview.
          </p>
        </div>

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.category} group={group} index={i} />
          ))}
        </div>

        {/* Handwritten aside */}
        <div className="skills__aside caveat">
          * currently building a PyTorch LoRA fine-tuning pipeline for Qwen3-VL.
        </div>
      </div>
    </section>
  )
}
