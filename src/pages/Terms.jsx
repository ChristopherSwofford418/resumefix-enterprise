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

export default function Terms() {
  return (
    <div style={styles.container}>
      <h1 style={styles.h1}>Terms of Service</h1>
      <p style={styles.updated}>Last updated: June 2025</p>

      <p style={styles.p}>
        Please read these Terms of Service carefully before using ResumeFix. By accessing or using our service, you agree to be bound by these terms.
      </p>

      <h2 style={styles.h2}>1. Acceptance of Terms</h2>
      <p style={styles.p}>By creating an account or using ResumeFix, you agree to these Terms. If you are using ResumeFix on behalf of an organization, you represent that you have the authority to bind that organization.</p>

      <h2 style={styles.h2}>2. Description of Service</h2>
      <p style={styles.p}>ResumeFix provides AI-powered resume scoring, tailoring, and job search assistance. The service is provided as a productivity tool to assist job seekers and does not guarantee employment outcomes.</p>

      <h2 style={styles.h2}>3. Auto-Apply Disclaimer</h2>
      <p style={styles.p}>Auto-Apply submits job applications on your behalf based on your configured preferences. You are responsible for the accuracy of your resume content and for ensuring applications are submitted to roles you are eligible for. We are not liable for applications submitted to positions you did not intend to apply to when acting within your configured preferences.</p>

      <h2 style={styles.h2}>4. User Accounts</h2>
      <p style={styles.p}>You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. Notify us immediately of any unauthorized access.</p>

      <h2 style={styles.h2}>5. Acceptable Use</h2>
      <p style={styles.p}>You agree not to use ResumeFix to misrepresent your qualifications or credentials. You agree not to use the service for any unlawful purpose or to violate any employer's application policies.</p>

      <h2 style={styles.h2}>6. Intellectual Property</h2>
      <p style={styles.p}>The ResumeFix platform and technology are owned by ResumeFix or its licensors. You retain ownership of your resume content but grant us a license to process it to deliver the service.</p>

      <h2 style={styles.h2}>7. Payment and Cancellation</h2>
      <p style={styles.p}>Paid subscriptions are billed monthly. You may cancel at any time. Refunds for unused periods are issued at our discretion.</p>

      <h2 style={styles.h2}>8. Limitation of Liability</h2>
      <p style={styles.p}>To the extent permitted by law, ResumeFix is not liable for indirect, incidental, or consequential damages. Our total liability will not exceed the amount paid in the three months preceding any claim.</p>

      <h2 style={styles.h2}>9. Changes to Terms</h2>
      <p style={styles.p}>We may update these Terms from time to time. Continued use of the service after changes constitutes acceptance of the revised Terms.</p>

      <h2 style={styles.h2}>10. Contact</h2>
      <p style={styles.p}>Questions? Email <a href="mailto:hello@resumefix.company" style={{ color: '#60a5fa' }}>hello@resumefix.company</a>.</p>
    </div>
  )
}
