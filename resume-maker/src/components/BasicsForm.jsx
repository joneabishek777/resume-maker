import AiButton from './AiButton'
import styles from './Form.module.css'

export default function BasicsForm({ data, update, gemini }) {
  const enhanceSummary = async () => {
    const prompt = `Write a professional 3-sentence resume summary for ${data.name || 'a professional'} who is a ${data.role || 'software engineer'}. Current draft: "${data.summary || 'none'}". Make it impactful, specific, and ATS-friendly. Return only the summary text, no quotes or extra formatting.`
    const { text, error } = await gemini.call('summary', prompt)
    if (error) return
    update('summary', text.trim())
  }

  return (
    <div className={styles.section}>
      <p className={styles.sectionTitle}>Personal info</p>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Full name</label>
          <input value={data.name} onChange={e => update('name', e.target.value)} placeholder="Madhan Kumar K" />
        </div>
        <div className={styles.field}>
          <label>Job title / role</label>
          <input value={data.role} onChange={e => update('role', e.target.value)} placeholder="Full Stack Developer" />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Email</label>
          <input value={data.email} onChange={e => update('email', e.target.value)} placeholder="you@email.com" />
        </div>
        <div className={styles.field}>
          <label>Phone</label>
          <input value={data.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" />
        </div>
      </div>

      <div className={styles.field}>
        <label>Location</label>
        <input value={data.location} onChange={e => update('location', e.target.value)} placeholder="Salem, India" />
      </div>

      <div className={styles.field}>
        <label>GitHub URL</label>
        <input value={data.github} onChange={e => update('github', e.target.value)} placeholder="https://github.com/username" />
      </div>

      <div className={styles.field}>
        <label>LinkedIn URL</label>
        <input value={data.linkedin} onChange={e => update('linkedin', e.target.value)} placeholder="https://linkedin.com/in/username" />
      </div>

      <div className={styles.field}>
        <label>Portfolio / Website</label>
        <input value={data.portfolio} onChange={e => update('portfolio', e.target.value)} placeholder="https://yoursite.com" />
      </div>

      <p className={styles.sectionTitle}>Professional summary</p>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label>Summary</label>
          <AiButton onClick={enhanceSummary} loading={gemini.loading['summary']} label="AI enhance" />
        </div>
        <textarea
          value={data.summary}
          onChange={e => update('summary', e.target.value)}
          placeholder="A brief overview of who you are and what you bring…"
          rows={4}
        />
      </div>
    </div>
  )
}
