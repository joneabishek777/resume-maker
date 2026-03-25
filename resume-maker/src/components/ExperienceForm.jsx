import AiButton from './AiButton'
import styles from './Form.module.css'

export default function ExperienceForm({ experiences, add, update, remove, gemini }) {
  const aiWrite = async (exp) => {
    const prompt = `Write 4 strong bullet points for a resume for the role "${exp.title || 'Developer'}" at "${exp.company || 'a company'}". Focus on impact, use numbers/metrics where possible, start each with a strong action verb. Return only the bullet points separated by newlines, each starting with •`
    const { text, error } = await gemini.call(`exp_${exp.id}`, prompt)
    if (error) return
    update(exp.id, 'desc', text.trim())
  }

  return (
    <div className={styles.section}>
      <p className={styles.sectionTitle}>Work experience</p>

      {experiences.length === 0 && (
        <p className={styles.empty}>No experience added yet. Click below to add.</p>
      )}

      {experiences.map((exp) => (
        <div key={exp.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>Experience</span>
            <button className={styles.removeBtn} onClick={() => remove(exp.id)} title="Remove">×</button>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Job title</label>
              <input value={exp.title} onChange={e => update(exp.id, 'title', e.target.value)} placeholder="Frontend Engineer" />
            </div>
            <div className={styles.field}>
              <label>Company</label>
              <input value={exp.company} onChange={e => update(exp.id, 'company', e.target.value)} placeholder="Acme Corp" />
            </div>
          </div>

          <div className={styles.field}>
            <label>Duration</label>
            <input value={exp.date} onChange={e => update(exp.id, 'date', e.target.value)} placeholder="Jan 2022 – Present" />
          </div>

          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label>Description</label>
              <AiButton
                onClick={() => aiWrite(exp)}
                loading={gemini.loading[`exp_${exp.id}`]}
                label="AI write"
              />
            </div>
            <textarea
              value={exp.desc}
              onChange={e => update(exp.id, 'desc', e.target.value)}
              placeholder="Describe your responsibilities and achievements…"
              rows={4}
            />
          </div>
        </div>
      ))}

      <button className={styles.addBtn} onClick={add}>+ Add experience</button>
    </div>
  )
}
