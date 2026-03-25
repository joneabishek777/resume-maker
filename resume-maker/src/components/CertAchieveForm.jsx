import styles from './Form.module.css'

export default function CertAchieveForm({ certifications, achievements, cert, achieve }) {
  return (
    <div className={styles.section}>

      {/* Certifications */}
      <p className={styles.sectionTitle}>Certifications</p>

      {certifications.length === 0 && (
        <p className={styles.empty}>No certifications added yet.</p>
      )}

      {certifications.map((c) => (
        <div key={c.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>Certificate</span>
            <button className={styles.removeBtn} onClick={() => cert.remove(c.id)}>×</button>
          </div>
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Certificate name</label>
              <input value={c.name} onChange={e => cert.update(c.id, 'name', e.target.value)} placeholder="Python" />
            </div>
            <div className={styles.field}>
              <label>Issued by</label>
              <input value={c.issuer} onChange={e => cert.update(c.id, 'issuer', e.target.value)} placeholder="HackerRank" />
            </div>
          </div>
        </div>
      ))}

      <button className={styles.addBtn} onClick={() => cert.add()}>+ Add certification</button>

      {/* Achievements */}
      <p className={styles.sectionTitle} style={{ marginTop: 24 }}>Achievements</p>

      {achievements.length === 0 && (
        <p className={styles.empty}>No achievements added yet.</p>
      )}

      {achievements.map((a) => (
        <div key={a.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>Achievement</span>
            <button className={styles.removeBtn} onClick={() => achieve.remove(a.id)}>×</button>
          </div>
          <div className={styles.field}>
            <label>Achievement</label>
            <input
              value={a.text}
              onChange={e => achieve.update(a.id, 'text', e.target.value)}
              placeholder="Finalist in Smart India Hackathon (College level)"
            />
          </div>
        </div>
      ))}

      <button className={styles.addBtn} onClick={() => achieve.add()}>+ Add achievement</button>
    </div>
  )
}
