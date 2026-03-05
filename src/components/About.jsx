import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const strengths = [
  'Deep hardware and electronics background',
  'Full-stack web development (Django + React)',
  'Systems thinking applied to software architecture',
  'Fast learner, self-driven, detail-oriented',
  'Experience bridging technical and non-technical teams',
]

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 24px', backgroundColor: 'rgba(255,255,255,0.015)' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '64px',
          alignItems: 'center',
        }}
      >
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
              marginBottom: '20px',
            }}
          >
            About Us
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '20px',
              lineHeight: 1.2,
            }}
          >
            Engineering Expertise,
            <br />
            <span style={{ color: '#3b82f6' }}>Software Precision</span>
          </h2>
          <p
            style={{
              color: '#94a3b8',
              lineHeight: 1.75,
              marginBottom: '16px',
              fontSize: '1rem',
            }}
          >
            NexBridge was founded by engineers who grew tired of the gap between hardware teams and
            software teams. We speak both languages fluently — and we build solutions that actually
            work end-to-end.
          </p>
          <p
            style={{
              color: '#94a3b8',
              lineHeight: 1.75,
              marginBottom: '32px',
              fontSize: '1rem',
            }}
          >
            Our background in electronics engineering gives us a unique edge: we understand your
            constraints at the system level, not just the application layer.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {strengths.map((item) => (
              <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <CheckCircle2 size={18} color="#3b82f6" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: visual card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '420px',
            }}
          >
            {/* Main card */}
            <div
              style={{
                backgroundColor: 'rgba(59,130,246,0.08)',
                border: '1px solid rgba(59,130,246,0.2)',
                borderRadius: '20px',
                padding: '40px',
              }}
            >
              <div style={{ marginBottom: '32px' }}>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '6px', letterSpacing: '0.06em' }}>
                  TECH STACK
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Python', 'Django', 'JavaScript', 'React', 'REST API', 'HTML/CSS', 'C/C++', 'MQTT', 'IoT'].map(
                    (tech) => (
                      <span
                        key={tech}
                        style={{
                          backgroundColor: 'rgba(59,130,246,0.12)',
                          border: '1px solid rgba(59,130,246,0.25)',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          fontSize: '0.8rem',
                          color: '#93c5fd',
                          fontWeight: 500,
                        }}
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                }}
              >
                {[
                  { label: 'Experience', value: '10+ yrs' },
                  { label: 'Projects Done', value: '30+' },
                  { label: 'Industries', value: '5+' },
                  { label: 'Availability', value: 'Open' },
                ].map((item) => (
                  <div key={item.label}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc' }}>{item.value}</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                backgroundColor: '#1e40af',
                borderRadius: '14px',
                padding: '14px 20px',
                boxShadow: '0 8px 32px rgba(59,130,246,0.3)',
              }}
            >
              <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>EE + SW</div>
              <div style={{ fontSize: '0.7rem', color: '#93c5fd', marginTop: '2px' }}>Dual Expertise</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
