import styles from './Form.module.css'

export default function EducationForm({ educations, add, update, remove }) {
  return (
    <div className={styles.section}>
      <p className={styles.sectionTitle}>Education</p>

      {educations.length === 0 && (
        <p className={styles.empty}>No education added yet. Click below to add.</p>
      )}

      {educations.map((edu) => (
        <div key={edu.id} className={`${styles.entryCard} fade-in`}>
          <div className={styles.entryHeader}>
            <span className={styles.entryLabel}>
              {edu.type === 'school' ? 'Schooling' : 'Degree'}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <select
                value={edu.type || 'degree'}
                onChange={e => update(edu.id, 'type', e.target.value)}
                style={{ width: 'auto', padding: '3px 8px', fontSize: 11 }}
              >
                <option value="degree">College / University</option>
                <option value="school">School (10th / 12th)</option>
              </select>
              <button className={styles.removeBtn} onClick={() => remove(edu.id)} title="Remove">×</button>
            </div>
          </div>

          {/* College / University fields */}
          {(edu.type === 'degree' || !edu.type) && (
            <>
              <div className={styles.field}>
                <label>Degree / Qualification</label>
                <input value={edu.degree} onChange={e => update(edu.id, 'degree', e.target.value)} placeholder="B.E Computer Science" />
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>University / College</label>
                  <input value={edu.school} onChange={e => update(edu.id, 'school', e.target.value)} placeholder="Anna University" />
                </div>
                <div className={styles.field}>
                  <label>Years</label>
                  <input value={edu.date} onChange={e => update(edu.id, 'date', e.target.value)} placeholder="2020 – 2024" />
                </div>
              </div>
              <div className={styles.field}>
                <label>Grade / GPA / CGPA</label>
                <input value={edu.grade} onChange={e => update(edu.id, 'grade', e.target.value)} placeholder="8.5 CGPA" />
              </div>
            </>
          )}

          {/* School fields */}
          {edu.type === 'school' && (
            <>
              <div className={styles.field}>
                <label>School name</label>
                <input value={edu.schoolName} onChange={e => update(edu.id, 'schoolName', e.target.value)} placeholder="St. Joseph's Higher Secondary School" />
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Board</label>
                  <input value={edu.schoolBoard} onChange={e => update(edu.id, 'schoolBoard', e.target.value)} placeholder="CBSE / State Board" />
                </div>
                <div className={styles.field}>
                  <label>Year of passing</label>
                  <input value={edu.schoolYear} onChange={e => update(edu.id, 'schoolYear', e.target.value)} placeholder="2020" />
                </div>
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Class</label>
                  <select value={edu.schoolClass || '12'} onChange={e => update(edu.id, 'schoolClass', e.target.value)} style={{ width: '100%' }}>
                    <option value="12">12th Standard (HSC)</option>
                    <option value="10">10th Standard (SSLC)</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label>Percentage / Grade</label>
                  <input value={edu.schoolGrade} onChange={e => update(edu.id, 'schoolGrade', e.target.value)} placeholder="92% / A+" />
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      <button className={styles.addBtn} onClick={add}>+ Add education</button>
    </div>
  )
}
