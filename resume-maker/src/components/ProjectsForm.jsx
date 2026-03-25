import AiButton from './AiButton'
import styles from './Form.module.css'

export default function ProjectsForm({ projects, add, update, remove, gemini }) {
  const aiWrite = async (proj) => {
    const prompt = `Write 4 strong bullet points describing the project "${proj.name || 'a web project'}" built with "${proj.tech || 'web technologies'}". Focus on what was built, technical decisions, and impact. Start each bullet with •. Return only the bullets separated by newlines.`
    const { text, error } = await gemini.call(`proj_${proj.id}`, prompt)
    if (error) return
    update(proj.id, 'desc', text.trim())
  }

  return (
    <div className={styles.section}>
      <p className={styles.sectionTitle}>Projects</p>

      {projects.length === 0 && (
        <p className={styles.empty}>No projects added yet. Click below to add.</p>
      )}

      {projects.map((proj) => (
        <div key={proj.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>Project</span>
            <button className={styles.removeBtn} onClick={() => remove(proj.id)}>×</button>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Project name</label>
              <input value={proj.name} onChange={e => update(proj.id, 'name', e.target.value)} placeholder="CODE2GETHER" />
            </div>
            <div className={styles.field}>
              <label>Duration</label>
              <input value={proj.date} onChange={e => update(proj.id, 'date', e.target.value)} placeholder="Sep 2023 – Dec 2023" />
            </div>
          </div>

          <div className={styles.field}>
            <label>Tech stack</label>
            <input value={proj.tech} onChange={e => update(proj.id, 'tech', e.target.value)} placeholder="Django, HTML/CSS, JavaScript, SQLite" />
          </div>

          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label>Description</label>
              <AiButton onClick={() => aiWrite(proj)} loading={gemini.loading[`proj_${proj.id}`]} label="AI write" />
            </div>
            <textarea
              value={proj.desc}
              onChange={e => update(proj.id, 'desc', e.target.value)}
              placeholder="Describe what you built and your contributions…"
              rows={4}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>GitHub link</label>
              <input value={proj.github} onChange={e => update(proj.id, 'github', e.target.value)} placeholder="https://github.com/..." />
            </div>
            <div className={styles.field}>
              <label>Live link</label>
              <input value={proj.live} onChange={e => update(proj.id, 'live', e.target.value)} placeholder="https://..." />
            </div>
          </div>
        </div>
      ))}

      <button className={styles.addBtn} onClick={() => add()}>+ Add project</button>
    </div>
  )
}
