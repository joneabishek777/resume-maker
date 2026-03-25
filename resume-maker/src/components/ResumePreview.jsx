import { forwardRef } from 'react'
import s from './ResumePreview.module.css'

const ResumePreview = forwardRef(function ResumePreview({ data }, ref) {
  const { name, role, email, phone, location, github, linkedin, portfolio,
          summary, skillGroups, educations, experiences, projects, certifications, achievements } = data

  const hasContent = name || email || summary || educations.length || experiences.length || projects.length

  if (!hasContent) {
    return <div className={s.empty}>Fill in the form to see your resume here ✦</div>
  }

  return (
    <div className={s.resume} ref={ref}>

      {/* NAME + ROLE HEADER */}
      <div className={s.header}>
        <h1 className={s.name}>{name || 'Your Name'}</h1>
        {role && <div className={s.role}>{role}</div>}
        <div className={s.contacts}>
          {email     && <ContactItem icon="✉" text={email} />}
          {phone     && <ContactItem icon="📞" text={phone} />}
          {location  && <ContactItem icon="📍" text={location} />}
          {github    && <ContactItem icon="⌥" text={github} href={github} />}
          {linkedin  && <ContactItem icon="in" text={linkedin} href={linkedin} bold />}
          {portfolio && <ContactItem icon="↗" text={portfolio} href={portfolio} />}
        </div>
      </div>

      {/* SUMMARY */}
      {summary && (
        <Section title="Summary">
          <p className={s.summary}>{summary}</p>
        </Section>
      )}

      {/* EDUCATION */}
      {educations.length > 0 && (
        <Section title="Education">
          {educations.map(edu => (
            <div key={edu.id} className={s.eduEntry}>
              {edu.type === 'school' ? (
                <div className={s.entryRow}>
                  <div>
                    <span className={s.entryTitle}>
                      {edu.schoolClass === '10' ? '10th' : '12th'} - {edu.schoolName || 'School'}
                    </span>
                    {edu.schoolBoard && <span className={s.entryMeta}> ({edu.schoolBoard})</span>}
                    {edu.schoolGrade && <div className={s.entryGrade}>Percentage {edu.schoolGrade}</div>}
                  </div>
                  {edu.schoolYear && <span className={s.entryDate}>{edu.schoolYear}</span>}
                </div>
              ) : (
                <div className={s.entryRow}>
                  <div>
                    <span className={s.entryTitle}>{edu.degree || 'Degree'}{edu.school ? ` - ${edu.school}` : ''}</span>
                    {edu.grade && <div className={s.entryGrade}>Current CGPA : {edu.grade}</div>}
                  </div>
                  {edu.date && <span className={s.entryDate}>{edu.date}{edu.location ? ` | ${edu.location}` : ''}</span>}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* TECHNICAL SKILLS */}
      {skillGroups.length > 0 && (
        <Section title="Technical Skills">
          <div className={s.skillsGrid}>
            {skillGroups.map(g => (
              <div key={g.id} className={s.skillGroup}>
                <span className={s.skillLabel}>{g.label}:</span>
                <span className={s.skillValues}> {g.skills}</span>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* PROFESSIONAL EXPERIENCE */}
      {experiences.length > 0 && (
        <Section title="Professional Experience">
          {experiences.map(exp => (
            <div key={exp.id} className={s.entry}>
              <div className={s.entryRow}>
                <div>
                  <span className={s.entryTitle}>{exp.title || 'Role'}</span>
                  {exp.company && <div className={s.entryCompany}>{exp.company}</div>}
                </div>
                {exp.date && <span className={s.entryDate}>{exp.date}</span>}
              </div>
              {exp.desc && (
                <div className={s.entryDesc}>
                  {exp.desc.split('\n').filter(l => l.trim()).map((line, i) => (
                    <div key={i} className={s.bullet}>{line}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* PROJECTS */}
      {projects.length > 0 && (
        <Section title="Projects">
          {projects.map(proj => (
            <div key={proj.id} className={s.entry}>
              <div className={s.entryRow}>
                <div>
                  <span className={s.entryTitle}>{proj.name || 'Project'}</span>
                  {proj.tech && <div className={s.entryTech}>{proj.tech}</div>}
                </div>
                {proj.date && <span className={s.entryDate}>{proj.date}</span>}
              </div>
              {proj.desc && (
                <div className={s.entryDesc}>
                  {proj.desc.split('\n').filter(l => l.trim()).map((line, i) => (
                    <div key={i} className={s.bullet}>{line}</div>
                  ))}
                </div>
              )}
              <div className={s.projLinks}>
                {proj.github && <span><b>GitHub:</b> {proj.github}</span>}
                {proj.live   && <span><b>Live:</b> {proj.live}</span>}
              </div>
            </div>
          ))}
        </Section>
      )}

      {/* CERTIFICATIONS */}
      {certifications.length > 0 && (
        <Section title="Certificates">
          <div className={s.certGrid}>
            {certifications.map(c => (
              <div key={c.id} className={s.certItem}>
                • {c.name}{c.issuer ? ` - ${c.issuer}` : ''}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ACHIEVEMENTS */}
      {achievements.length > 0 && (
        <Section title="Achievements">
          {achievements.map(a => (
            <div key={a.id} className={s.bullet}>• {a.text}</div>
          ))}
        </Section>
      )}

    </div>
  )
})

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{
        fontSize: 15, fontWeight: 700, color: '#1a1a1a',
        borderBottom: '1.5px solid #1a1a1a',
        paddingBottom: 4, marginBottom: 10,
      }}>
        {title}
      </div>
      {children}
    </div>
  )
}

function ContactItem({ icon, text, href, bold }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#333' }}>
      <span style={{ fontWeight: bold ? 700 : 400 }}>{icon}</span>
      {href
        ? <a href={href} style={{ color: '#333', textDecoration: 'none' }}>{text}</a>
        : <span>{text}</span>
      }
    </span>
  )
}

export default ResumePreview
