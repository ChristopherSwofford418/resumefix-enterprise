import { Link } from 'react-router-dom'

const BLUE = '#2563EB'
const NAVY = '#0f172a'

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(15,23,42,0.95)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid rgba(37,99,235,0.15)',
    padding: '0 24px',
  },
  inner: {
    maxWidth: 1120,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  logo: {
    fontSize: 22,
    fontWeight: 700,
    color: BLUE,
    letterSpacing: '-0.5px',
  },
  links: {
    display: 'flex',
    gap: 32,
    alignItems: 'center',
  },
  link: {
    fontSize: 15,
    fontWeight: 500,
    color: '#94a3b8',
    transition: 'color 0.15s',
  },
  cta: {
    background: BLUE,
    color: '#fff',
    padding: '9px 20px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    border: 'none',
    transition: 'background 0.15s',
  },
}

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>ResumeFix</Link>
        <div style={styles.links}>
          <Link to="/blog" style={styles.link}>Blog</Link>
          <a href="/#features" style={styles.link}>Features</a>
          <a href="/#pricing" style={styles.link}>Pricing</a>
          <a
            href="https://resumefix.io"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.cta}
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  )
}
