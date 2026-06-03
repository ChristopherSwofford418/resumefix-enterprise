import { Link } from 'react-router-dom'

const BLUE = '#2563EB'

const styles = {
  footer: {
    background: '#080f1a',
    borderTop: '1px solid rgba(37,99,235,0.15)',
    padding: '48px 24px 32px',
    marginTop: 80,
  },
  inner: {
    maxWidth: 1120,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: 40,
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: BLUE,
    display: 'block',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 1.5,
  },
  colTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 12,
  },
  colLink: {
    display: 'block',
    fontSize: 14,
    color: '#475569',
    marginBottom: 8,
  },
  bottom: {
    maxWidth: 1120,
    margin: '32px auto 0',
    paddingTop: 24,
    borderTop: '1px solid rgba(37,99,235,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  copy: {
    fontSize: 13,
    color: '#475569',
  },
}

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div>
          <span style={styles.logo}>ResumeFix</span>
          <p style={styles.tagline}>Stop getting ghosted. Start getting interviews.</p>
        </div>
        <div>
          <p style={styles.colTitle}>Product</p>
          <a href="/#features" style={styles.colLink}>Features</a>
          <a href="/#pricing" style={styles.colLink}>Pricing</a>
          <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer" style={styles.colLink}>Try ResumeFix</a>
        </div>
        <div>
          <p style={styles.colTitle}>Resources</p>
          <Link to="/blog" style={styles.colLink}>Blog</Link>
          <Link to="/privacy" style={styles.colLink}>Privacy Policy</Link>
          <Link to="/terms" style={styles.colLink}>Terms of Service</Link>
        </div>
        <div>
          <p style={styles.colTitle}>Contact</p>
          <a href="mailto:hello@resumefix.company" style={styles.colLink}>hello@resumefix.company</a>
        </div>
      </div>
      <div style={styles.bottom}>
        <span style={styles.copy}>© {new Date().getFullYear()} ResumeFix. All rights reserved.</span>
        <span style={styles.copy}>
          <Link to="/privacy" style={{ color: '#475569' }}>Privacy</Link>
          {' · '}
          <Link to="/terms" style={{ color: '#475569' }}>Terms</Link>
        </span>
      </div>
    </footer>
  )
}
