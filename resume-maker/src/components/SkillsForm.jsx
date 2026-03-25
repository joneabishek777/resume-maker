import AiButton from './AiButton'
import styles from './Form.module.css'

export default function SkillsForm({ skillGroups, add, update, remove, gemini, role }) {
  const suggestSkills = async () => {
    const prompt = `List skill groups for a ${role || 'software engineer'} resume. Return ONLY valid JSON array, no markdown:
[
  {"label": "Programming Languages", "skills": "Python, Java, C++"},
  {"label": "Web Development", "skills": "HTML5, CSS3, JavaScript"},
  {"label": "Frameworks/Libraries", "skills": "React, Django, Node.js"},
  {"label": "Database Management", "skills": "MySQL, SQLite, MongoDB"}
]`
    const { text, error } = await gemini.call('skills', prompt)
    if (error) return
    try {
      const clean = text.replace(/```json|```/g, '').trim()
      const groups = JSON.parse(clean)
      groups.forEach(g => add({ label: g.label, skills: g.skills }))
    } catch { }
  }

  return (
    <div className={styles.section}>
      <div className={styles.labelRow} style={{ marginBottom: 12 }}>
        <p className={styles.sectionTitle} style={{ margin: 0 }}>Technical skills</p>
        <AiButton onClick={suggestSkills} loading={gemini.loading['skills']} label="AI suggest" />
      </div>

      <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 12 }}>
        Add skill groups like "Programming Languages", "Frameworks", etc.
      </p>

      {skillGroups.length === 0 && (
        <p className={styles.empty}>No skills added. Click below or use AI suggest.</p>
      )}

      {skillGroups.map((group) => (
        <div key={group.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>Skill group</span>
            <button className={styles.removeBtn} onClick={() => remove(group.id)}>×</button>
          </div>
          <div className={styles.field}>
            <label>Group label</label>
            <input value={group.label} onChange={e => update(group.id, 'label', e.target.value)} placeholder="Programming Languages" />
          </div>
          <div className={styles.field}>
            <label>Skills (comma separated)</label>
            <input value={group.skills} onChange={e => update(group.id, 'skills', e.target.value)} placeholder="Python, Java, C++" />
          </div>
        </div>
      ))}

      <button className={styles.addBtn} onClick={() => add()}>+ Add skill group</button>
    </div>
  )
}

