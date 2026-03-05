import { motion } from 'framer-motion'
import { Cpu, Globe, Wifi, BarChart3, Code2, Settings } from 'lucide-react'

const services = [
  {
    icon: Cpu,
    title: 'Embedded Systems',
    description:
      'Design and development of firmware and low-level software for microcontrollers, PLCs, and custom hardware platforms.',
  },
  {
    icon: Wifi,
    title: 'IoT Solutions',
    description:
      'End-to-end IoT architecture: sensor integration, wireless protocols (MQTT, LoRa, BLE), cloud connectivity, and real-time dashboards.',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'Modern, fast, and scalable web applications built with React, Django, and REST APIs. From landing pages to full SaaS platforms.',
  },
  {
    icon: BarChart3,
    title: 'Data & Monitoring',
    description:
      'Custom dashboards and analytics tools that turn raw sensor data and business metrics into clear, actionable insights.',
  },
  {
    icon: Code2,
    title: 'API Integration',
    description:
      'Connecting your systems through well-structured REST APIs, third-party integrations, and automation workflows.',
  },
  {
    icon: Settings,
    title: 'Technical Consulting',
    description:
      'Architecture reviews, tech stack decisions, and hands-on support for engineering teams navigating complex technical challenges.',
  },
]

export default function Services() {
  return (
    <section id="services" style={{ padding: '100px 24px', position: 'relative' }}>
      {/* Divider line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '100px',
          background: 'linear-gradient(to bottom, transparent, rgba(59,130,246,0.4), transparent)',
        }}
      />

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
            What We Do
          </span>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '16px',
            }}
          >
            Full-Spectrum Engineering Services
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto' }}>
            Whether your challenge lives in hardware, software, or the connection between them — we handle it.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '16px',
                  padding: '32px',
                  transition: 'border-color 0.3s, background-color 0.3s',
                  cursor: 'default',
                }}
                whileHover={{
                  borderColor: 'rgba(59,130,246,0.4)',
                  backgroundColor: 'rgba(59,130,246,0.05)',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    backgroundColor: 'rgba(59,130,246,0.15)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                  }}
                >
                  <Icon size={22} color="#3b82f6" />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '10px' }}>
                  {service.title}
                </h3>
                <p style={{ color: '#64748b', lineHeight: 1.65, fontSize: '0.95rem' }}>
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
