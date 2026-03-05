import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '40px 24px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        <div>
          <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>
            Nex<span style={{ color: '#3b82f6' }}>Bridge</span>
          </span>
          <p style={{ color: '#475569', fontSize: '0.85rem', marginTop: '6px' }}>
            Bridging Electronics & Software — {year}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          {[
            { icon: Github, href: '#' },
            { icon: Linkedin, href: '#' },
            { icon: Mail, href: 'mailto:contact@nexbridge.io' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              style={{
                width: '40px',
                height: '40px',
                backgroundColor: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#64748b',
                textDecoration: 'none',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#3b82f6'
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#64748b'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
              }}
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
