import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    tag: 'IoT + Web',
    title: 'Smart Factory Monitor',
    description:
      'Real-time monitoring system for industrial machines. Sensors connected via MQTT, data stored in Django backend, visualized in a React dashboard with live alerts.',
    stack: ['Python', 'Django', 'React', 'MQTT', 'WebSocket'],
    color: '#3b82f6',
  },
  {
    tag: 'Web App',
    title: 'Field Service Manager',
    description:
      'Web platform for managing field engineering teams. Includes job scheduling, GPS tracking, report generation, and a client-facing status portal.',
    stack: ['Django REST', 'React', 'PostgreSQL', 'Tailwind'],
    color: '#8b5cf6',
  },
  {
    tag: 'Embedded + API',
    title: 'Energy Audit System',
    description:
      'Embedded data logger for industrial energy consumption. Custom firmware on STM32, REST API for data ingestion, and a web dashboard for visualization and PDF reporting.',
    stack: ['C/C++', 'STM32', 'Python', 'Django', 'React'],
    color: '#06b6d4',
  },
]

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(59,130,246,0.1)',
              border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: '999px',
              padding: '4px 14px',
              color: '#93c5fd',
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Our Work
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
            }}
          >
            Selected Projects
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '480px', margin: '0 auto' }}>
            A sample of end-to-end solutions we have designed and delivered.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '20px',
                padding: '40px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '32px',
                alignItems: 'center',
                transition: 'border-color 0.3s',
              }}
              whileHover={{ borderColor: `${project.color}40` }}
            >
              {/* Left */}
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: `${project.color}18`,
                    border: `1px solid ${project.color}40`,
                    borderRadius: '6px',
                    padding: '3px 10px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: project.color,
                    marginBottom: '16px',
                  }}
                >
                  {project.tag}
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '12px' }}>{project.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.65, fontSize: '0.95rem' }}>{project.description}</p>
              </div>

              {/* Right */}
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.75rem', color: '#475569', marginBottom: '10px', letterSpacing: '0.06em' }}>
                    TECH USED
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          fontSize: '0.8rem',
                          color: '#cbd5e1',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a
                    href="#"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#94a3b8',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      transition: 'color 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#f8fafc'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#94a3b8'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    }}
                  >
                    <Github size={15} /> Code
                  </a>
                  <a
                    href="#"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: project.color,
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      border: `1px solid ${project.color}40`,
                      borderRadius: '8px',
                      padding: '8px 14px',
                      transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = `${project.color}15`)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <ExternalLink size={15} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
