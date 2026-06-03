import { useState } from 'react'

const BLUE = '#2563EB'
const NAVY = '#0f172a'
const NAVY2 = '#1e293b'
const NAVY3 = '#0d1421'

const styles = {
  // Hero
  hero: {
    padding: '100px 24px 80px',
    textAlign: 'center',
    background: `linear-gradient(180deg, ${NAVY3} 0%, ${NAVY} 100%)`,
  },
  heroInner: {
    maxWidth: 800,
    margin: '0 auto',
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(37,99,235,0.15)',
    color: '#60a5fa',
    fontSize: 13,
    fontWeight: 600,
    padding: '5px 14px',
    borderRadius: 20,
    marginBottom: 24,
    border: '1px solid rgba(37,99,235,0.3)',
  },
  h1: {
    fontSize: 'clamp(36px, 6vw, 64px)',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-1.5px',
    color: '#f1f5f9',
    marginBottom: 20,
  },
  h1Accent: {
    color: '#60a5fa',
  },
  heroSub: {
    fontSize: 20,
    color: '#94a3b8',
    maxWidth: 560,
    margin: '0 auto 36px',
    lineHeight: 1.6,
  },
  heroBtns: {
    display: 'flex',
    gap: 12,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    background: BLUE,
    color: '#fff',
    border: 'none',
    padding: '14px 28px',
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnSecondary: {
    background: 'transparent',
    color: '#94a3b8',
    border: '1.5px solid #334155',
    padding: '14px 28px',
    borderRadius: 10,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },

  // Section
  section: {
    padding: '80px 24px',
    background: NAVY,
  },
  sectionAlt: {
    padding: '80px 24px',
    background: NAVY2,
  },
  sectionInner: {
    maxWidth: 1120,
    margin: '0 auto',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#60a5fa',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 12,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 'clamp(28px, 4vw, 42px)',
    fontWeight: 800,
    color: '#f1f5f9',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: '-0.5px',
  },
  sectionSub: {
    fontSize: 18,
    color: '#94a3b8',
    textAlign: 'center',
    maxWidth: 560,
    margin: '0 auto 56px',
    lineHeight: 1.6,
  },

  // Features
  featGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 24,
  },
  featCard: {
    background: NAVY2,
    border: '1px solid #1e3a6e',
    borderRadius: 16,
    padding: '28px 24px',
  },
  featIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  featTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#f1f5f9',
    marginBottom: 8,
  },
  featDesc: {
    fontSize: 15,
    color: '#94a3b8',
    lineHeight: 1.6,
  },

  // Pricing
  pricingGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 24,
    maxWidth: 900,
    margin: '0 auto',
  },
  pricingCard: {
    background: NAVY,
    border: '1px solid #1e293b',
    borderRadius: 16,
    padding: 32,
  },
  pricingCardFeatured: {
    background: BLUE,
    borderRadius: 16,
    padding: 32,
    border: `2px solid ${BLUE}`,
  },
  planName: {
    fontSize: 14,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 12,
  },
  price: {
    fontSize: 48,
    fontWeight: 800,
    letterSpacing: '-1px',
    lineHeight: 1,
    marginBottom: 4,
    color: '#f1f5f9',
  },
  priceFeatured: {
    fontSize: 48,
    fontWeight: 800,
    letterSpacing: '-1px',
    lineHeight: 1,
    marginBottom: 4,
    color: '#fff',
  },
  priceUnit: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 20,
  },
  priceUnitLight: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 20,
  },
  planDivider: {
    borderColor: '#1e293b',
    margin: '20px 0',
  },
  planDividerLight: {
    borderColor: 'rgba(255,255,255,0.3)',
    margin: '20px 0',
  },
  planFeature: {
    fontSize: 15,
    marginBottom: 10,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: '#94a3b8',
  },
  planFeatureLight: {
    fontSize: 15,
    marginBottom: 10,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: 'rgba(255,255,255,0.9)',
  },
  planBtn: {
    display: 'block',
    width: '100%',
    marginTop: 24,
    padding: '12px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    textAlign: 'center',
    border: `1.5px solid ${BLUE}`,
    color: '#60a5fa',
    background: 'transparent',
    cursor: 'pointer',
  },
  planBtnWhite: {
    display: 'block',
    width: '100%',
    marginTop: 24,
    padding: '12px',
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 600,
    textAlign: 'center',
    border: '1.5px solid rgba(255,255,255,0.6)',
    color: '#fff',
    background: 'rgba(255,255,255,0.15)',
    cursor: 'pointer',
  },

  // Testimonials placeholder
  testimonialSection: {
    padding: '80px 24px',
    background: NAVY2,
    textAlign: 'center',
  },
  testimonialPlaceholder: {
    maxWidth: 560,
    margin: '0 auto',
    padding: '40px',
    border: '1px dashed #334155',
    borderRadius: 16,
    color: '#475569',
    fontSize: 15,
    lineHeight: 1.6,
  },

  // FAQ
  faqList: {
    maxWidth: 720,
    margin: '0 auto',
  },
  faqItem: {
    borderBottom: '1px solid #1e293b',
    padding: '20px 0',
  },
  faqQ: {
    fontSize: 17,
    fontWeight: 600,
    color: '#f1f5f9',
    marginBottom: 8,
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    userSelect: 'none',
  },
  faqA: {
    fontSize: 15,
    color: '#94a3b8',
    lineHeight: 1.7,
  },

  // CTA
  ctaSection: {
    padding: '80px 24px',
    background: `linear-gradient(135deg, #1e3a6e 0%, ${NAVY2} 100%)`,
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: 'clamp(28px, 4vw, 44px)',
    fontWeight: 800,
    color: '#f1f5f9',
    letterSpacing: '-0.5px',
    marginBottom: 16,
  },
  ctaSub: {
    fontSize: 18,
    color: '#94a3b8',
    maxWidth: 480,
    margin: '0 auto 32px',
    lineHeight: 1.6,
  },
}

const FEATURES = [
  {
    icon: '🎯',
    title: 'AI Resume Scoring',
    desc: 'Get an instant score on your resume against real ATS criteria — so you know exactly what to fix before applying.',
  },
  {
    icon: '✍️',
    title: 'Job-Specific Tailoring',
    desc: 'Paste a job description and Jamee rewrites your resume to match. Highlight the right skills, hit the right keywords.',
  },
  {
    icon: '🤖',
    title: 'Auto-Apply',
    desc: 'Let ResumeFix apply to matched jobs on your behalf. Set your preferences, approve matches, and let the AI do the work.',
  },
  {
    icon: '📊',
    title: 'Application Tracking',
    desc: 'One dashboard for every application — status, follow-ups, and next steps. No more spreadsheet chaos.',
  },
  {
    icon: '💡',
    title: 'Actionable Feedback',
    desc: 'Not just a score — specific, line-by-line suggestions to make your resume stronger for the roles you want.',
  },
  {
    icon: '⚡',
    title: 'Fast Turnaround',
    desc: 'Tailor and optimize your resume in minutes, not hours. Apply to more roles without sacrificing quality.',
  },
]

const FAQS = [
  {
    q: 'How does AI resume scoring work?',
    a: 'ResumeFix analyzes your resume against ATS (Applicant Tracking System) criteria — keyword density, formatting, section completeness, and more. You get a score and specific recommendations to improve it.',
  },
  {
    q: 'What does "job tailoring" mean?',
    a: 'You paste a job description, and ResumeFix rewrites your resume to emphasize the most relevant skills and experience for that specific role. Each application becomes targeted instead of generic.',
  },
  {
    q: 'What is the Auto-Apply plan?',
    a: 'With Auto-Apply, ResumeFix searches for matching jobs, tailors your resume for each, and submits applications on your behalf. You review and approve your job preferences and can pause at any time.',
  },
  {
    q: 'Do I need to be a tech worker to use ResumeFix?',
    a: 'No. ResumeFix works for any industry — healthcare, finance, education, marketing, and more. The AI adapts to your field and the roles you\'re targeting.',
  },
  {
    q: 'Is my resume data private?',
    a: 'Yes. Your resume data is stored securely and is never shared with third parties or used to train AI models without your consent.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={styles.faqItem}>
      <div style={styles.faqQ} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span style={{ color: '#60a5fa', fontSize: 20, lineHeight: 1 }}>{open ? '−' : '+'}</span>
      </div>
      {open && <p style={styles.faqA}>{a}</p>}
    </div>
  )
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <span style={styles.badge}>AI-Powered Job Search</span>
          <h1 style={styles.h1}>
            Stop getting ghosted.<br />
            <span style={styles.h1Accent}>Start getting interviews.</span>
          </h1>
          <p style={styles.heroSub}>
            ResumeFix scores your resume, tailors it to every job, and can even apply for you.
            Modern job search — without the grind.
          </p>
          <div style={styles.heroBtns}>
            <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer">
              <button style={styles.btnPrimary}>Fix My Resume Free →</button>
            </a>
            <a href="/#features">
              <button style={styles.btnSecondary}>See How It Works</button>
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={styles.section}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Features</p>
          <h2 style={styles.sectionTitle}>Everything you need to land the interview.</h2>
          <p style={styles.sectionSub}>
            From resume scoring to auto-applying, ResumeFix handles the heavy lifting of your job search.
          </p>
          <div style={styles.featGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} style={styles.featCard}>
                <div style={styles.featIcon}>{f.icon}</div>
                <h3 style={styles.featTitle}>{f.title}</h3>
                <p style={styles.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={styles.sectionAlt}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Pricing</p>
          <h2 style={styles.sectionTitle}>Start free. Upgrade when you're ready.</h2>
          <p style={styles.sectionSub}>
            No subscriptions that sneak up on you. Pick the plan that matches where you are in your search.
          </p>
          <div style={styles.pricingGrid}>
            <div style={styles.pricingCard}>
              <p style={{ ...styles.planName, color: '#64748b' }}>Free</p>
              <p style={styles.price}>$0</p>
              <p style={styles.priceUnit}>forever</p>
              <hr style={styles.planDivider} />
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> 3 resume scans/month</p>
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> AI resume score</p>
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> Basic feedback</p>
              <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer">
                <button style={styles.planBtn}>Get Started Free</button>
              </a>
            </div>
            <div style={styles.pricingCardFeatured}>
              <p style={{ ...styles.planName, color: 'rgba(255,255,255,0.8)' }}>Pro</p>
              <p style={styles.priceFeatured}>$19</p>
              <p style={styles.priceUnitLight}>per month</p>
              <hr style={styles.planDividerLight} />
              <p style={styles.planFeatureLight}><span>✓</span> Unlimited resume scans</p>
              <p style={styles.planFeatureLight}><span>✓</span> Job-specific tailoring</p>
              <p style={styles.planFeatureLight}><span>✓</span> Line-by-line feedback</p>
              <p style={styles.planFeatureLight}><span>✓</span> Application tracker</p>
              <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer">
                <button style={styles.planBtnWhite}>Start Pro →</button>
              </a>
            </div>
            <div style={styles.pricingCard}>
              <p style={{ ...styles.planName, color: '#64748b' }}>Auto-Apply</p>
              <p style={styles.price}>$79</p>
              <p style={styles.priceUnit}>per month</p>
              <hr style={styles.planDivider} />
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> Everything in Pro</p>
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> AI job matching</p>
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> Auto-apply on your behalf</p>
              <p style={styles.planFeature}><span style={{ color: '#60a5fa' }}>✓</span> Daily application reports</p>
              <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer">
                <button style={styles.planBtn}>Start Auto-Apply →</button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials (empty — no fake content) */}
      <section style={styles.testimonialSection}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>What Users Say</p>
          <h2 style={styles.sectionTitle}>Join job seekers already using ResumeFix.</h2>
          <p style={styles.sectionSub}>Testimonials coming soon as we grow.</p>
          <div style={styles.testimonialPlaceholder}>
            <p>We're just getting started. Real user stories will appear here soon.</p>
            <br />
            <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', fontWeight: 600 }}>
              Be one of the first → resumefix.io
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={styles.section}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>FAQ</p>
          <h2 style={styles.sectionTitle}>Common questions.</h2>
          <div style={styles.faqList}>
            {FAQS.map((item) => (
              <FAQItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Your next interview is one resume away.</h2>
        <p style={styles.ctaSub}>
          ResumeFix is free to start. Get your score in under two minutes.
        </p>
        <a href="https://resumefix.io" target="_blank" rel="noopener noreferrer">
          <button style={styles.btnPrimary}>Fix My Resume Free →</button>
        </a>
      </section>
    </main>
  )
}
