const styles = {
  container: {
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 24px 80px',
  },
  h1: {
    fontSize: 36,
    fontWeight: 800,
    color: '#f1f5f9',
    marginBottom: 8,
    letterSpacing: '-0.5px',
  },
  updated: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 40,
  },
  h2: {
    fontSize: 20,
    fontWeight: 700,
    color: '#e2e8f0',
    marginTop: 36,
    marginBottom: 10,
  },
  p: {
    fontSize: 16,
    color: '#94a3b8',
    lineHeight: 1.7,
    marginBottom: 12,
  },
}

export default function Privacy() {
  return (
    <div style={styles.container}>
      <h1 style={styles.h1}>Privacy Policy</h1>
      <p style={styles.updated}>Last updated: June 2025</p>

      <p style={styles.p}>
        ResumeFix ("we", "us", or "our") operates the ResumeFix platform and the resumefix.company website. This Privacy Policy describes how we collect, use, and protect information when you use our services.
      </p>

      <h2 style={styles.h2}>Information We Collect</h2>
      <p style={styles.p}>We collect information you provide directly, including your name, email address, resume content, and job preferences. We also collect usage data such as pages visited, features used, and device information to improve our services.</p>

      <h2 style={styles.h2}>How We Use Your Information</h2>
      <p style={styles.p}>We use your information to provide and improve our services, deliver personalized job matching, send relevant communications, and analyze usage. We do not sell your personal information to third parties.</p>

      <h2 style={styles.h2}>Resume Data</h2>
      <p style={styles.p}>Your resume content is processed by our AI systems solely to provide you with scores, suggestions, and tailored versions. We do not share your resume content with employers or third parties without your explicit consent. We do not use your resume to train AI models without your permission.</p>

      <h2 style={styles.h2}>Data Storage and Security</h2>
      <p style={styles.p}>Your data is stored securely using industry-standard encryption. We take reasonable measures to protect against unauthorized access, alteration, or disclosure of your information.</p>

      <h2 style={styles.h2}>Cookies</h2>
      <p style={styles.p}>We use cookies to maintain sessions and improve user experience. You can configure your browser to reject cookies, though some features may not function as expected.</p>

      <h2 style={styles.h2}>Your Rights</h2>
      <p style={styles.p}>You may request access to, correction of, or deletion of your personal data at any time by contacting us at hello@resumefix.company.</p>

      <h2 style={styles.h2}>Changes to This Policy</h2>
      <p style={styles.p}>We may update this Privacy Policy from time to time. We will notify users of material changes via email or a notice on our website.</p>

      <h2 style={styles.h2}>Contact Us</h2>
      <p style={styles.p}>Questions? Email <a href="mailto:hello@resumefix.company" style={{ color: '#60a5fa' }}>hello@resumefix.company</a>.</p>
    </div>
  )
}
