import { useRef } from 'react'
import ResumePreview from './ResumePreview'
import styles from './PreviewPane.module.css'

const PRINT_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #fff; }
  @page { margin: 15mm 15mm; size: A4; }

  .resume {
    width: 100%;
    background: #fff;
    color: #1a1a1a;
    font-family: 'DM Sans', sans-serif;
  }

  .r-name { font-size: 30px; font-weight: 800; color: #1a1a1a; letter-spacing: -0.5px; margin-bottom: 4px; }
  .r-role { font-size: 13px; color: #555; margin-bottom: 8px; }
  .r-contacts { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 16px; }
  .r-contact { font-size: 11px; color: #333; display: flex; align-items: center; gap: 4px; }

  .r-section { margin-bottom: 16px; }
  .r-sec-title { font-size: 14px; font-weight: 700; color: #1a1a1a; border-bottom: 1.5px solid #1a1a1a; padding-bottom: 4px; margin-bottom: 8px; }

  .r-entry { margin-bottom: 10px; }
  .r-entry-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
  .r-entry-title { font-size: 13px; font-weight: 600; color: #1a1a1a; }
  .r-entry-sub { font-size: 12px; color: #555; margin-top: 2px; }
  .r-entry-date { font-size: 11px; color: #555; white-space: nowrap; flex-shrink: 0; }
  .r-entry-grade { font-size: 12px; color: #555; margin-top: 2px; }
  .r-entry-tech { font-size: 11px; color: #666; font-style: italic; margin-top: 2px; }
  .r-bullet { font-size: 12px; color: #333; line-height: 1.65; padding-left: 4px; margin-top: 4px; }

  .r-summary { font-size: 12px; color: #444; line-height: 1.75; }

  .r-skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 20px; }
  .r-skill-group { font-size: 12px; line-height: 1.5; }
  .r-skill-label { font-weight: 700; color: #1a1a1a; }

  .r-proj-links { display: flex; gap: 14px; margin-top: 5px; font-size: 11px; color: #555; flex-wrap: wrap; }

  .r-cert-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px; }
  .r-cert-item { font-size: 12px; color: #333; line-height: 1.6; }
`

export default function PreviewPane({ data }) {
  const resumeRef = useRef(null)

  const handlePrint = () => {
    const { name, role, email, phone, location, github, linkedin, portfolio,
            summary, skillGroups, educations, experiences, projects, certifications, achievements } = data

    const contacts = [
      email    && `<span class="r-contact">✉ ${email}</span>`,
      phone    && `<span class="r-contact">📞 ${phone}</span>`,
      location && `<span class="r-contact">📍 ${location}</span>`,
      github   && `<span class="r-contact">⌥ ${github}</span>`,
      linkedin && `<span class="r-contact"><b>in</b> ${linkedin}</span>`,
      portfolio&& `<span class="r-contact">↗ ${portfolio}</span>`,
    ].filter(Boolean).join('')

    const eduHTML = educations.length ? `
      <div class="r-section">
        <div class="r-sec-title">Education</div>
        ${educations.map(edu => edu.type === 'school' ? `
          <div class="r-entry">
            <div class="r-entry-row">
              <div>
                <div class="r-entry-title">${edu.schoolClass === '10' ? '10th' : '12th'} - ${edu.schoolName || ''}</div>
                ${edu.schoolBoard ? `<div class="r-entry-sub">${edu.schoolBoard}</div>` : ''}
                ${edu.schoolGrade ? `<div class="r-entry-grade">Percentage ${edu.schoolGrade}</div>` : ''}
              </div>
              ${edu.schoolYear ? `<div class="r-entry-date">${edu.schoolYear}</div>` : ''}
            </div>
          </div>` : `
          <div class="r-entry">
            <div class="r-entry-row">
              <div>
                <div class="r-entry-title">${edu.degree || ''}${edu.school ? ` - ${edu.school}` : ''}</div>
                ${edu.grade ? `<div class="r-entry-grade">Current CGPA : ${edu.grade}</div>` : ''}
              </div>
              ${edu.date ? `<div class="r-entry-date">${edu.date}${edu.location ? ` | ${edu.location}` : ''}</div>` : ''}
            </div>
          </div>`
        ).join('')}
      </div>` : ''

    const skillsHTML = skillGroups.length ? `
      <div class="r-section">
        <div class="r-sec-title">Technical Skills</div>
        <div class="r-skills-grid">
          ${skillGroups.map(g => `
            <div class="r-skill-group">
              <span class="r-skill-label">${g.label}:</span> ${g.skills}
            </div>`).join('')}
        </div>
      </div>` : ''

    const expHTML = experiences.length ? `
      <div class="r-section">
        <div class="r-sec-title">Professional Experience</div>
        ${experiences.map(exp => `
          <div class="r-entry">
            <div class="r-entry-row">
              <div>
                <div class="r-entry-title">${exp.title || ''}</div>
                ${exp.company ? `<div class="r-entry-sub">${exp.company}</div>` : ''}
              </div>
              ${exp.date ? `<div class="r-entry-date">${exp.date}</div>` : ''}
            </div>
            ${exp.desc ? exp.desc.split('\n').filter(l=>l.trim()).map(l=>`<div class="r-bullet">${l}</div>`).join('') : ''}
          </div>`).join('')}
      </div>` : ''

    const projHTML = projects.length ? `
      <div class="r-section">
        <div class="r-sec-title">Projects</div>
        ${projects.map(proj => `
          <div class="r-entry">
            <div class="r-entry-row">
              <div>
                <div class="r-entry-title">${proj.name || ''}</div>
                ${proj.tech ? `<div class="r-entry-tech">${proj.tech}</div>` : ''}
              </div>
              ${proj.date ? `<div class="r-entry-date">${proj.date}</div>` : ''}
            </div>
            ${proj.desc ? proj.desc.split('\n').filter(l=>l.trim()).map(l=>`<div class="r-bullet">${l}</div>`).join('') : ''}
            <div class="r-proj-links">
              ${proj.github ? `<span><b>GitHub:</b> ${proj.github}</span>` : ''}
              ${proj.live   ? `<span><b>Live:</b> ${proj.live}</span>` : ''}
            </div>
          </div>`).join('')}
      </div>` : ''

    const certHTML = certifications.length ? `
      <div class="r-section">
        <div class="r-sec-title">Certificates</div>
        <div class="r-cert-grid">
          ${certifications.map(c => `<div class="r-cert-item">• ${c.name}${c.issuer ? ` - ${c.issuer}` : ''}</div>`).join('')}
        </div>
      </div>` : ''

    const achieveHTML = achievements.length ? `
      <div class="r-section">
        <div class="r-sec-title">Achievements</div>
        ${achievements.map(a => `<div class="r-bullet">• ${a.text}</div>`).join('')}
      </div>` : ''

    const win = window.open('', '_blank')
    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>${name || 'Resume'}</title>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
  <style>${PRINT_CSS}</style>
</head>
<body>
<div class="resume">
  <div class="r-header">
    <div class="r-name">${name || 'Your Name'}</div>
    ${role ? `<div class="r-role">${role}</div>` : ''}
    <div class="r-contacts">${contacts}</div>
  </div>
  ${summary ? `<div class="r-section"><div class="r-sec-title">Summary</div><div class="r-summary">${summary}</div></div>` : ''}
  ${eduHTML}
  ${skillsHTML}
  ${expHTML}
  ${projHTML}
  ${certHTML}
  ${achieveHTML}
</div>
</body>
</html>`)
    win.document.close()
    setTimeout(() => { win.print() }, 800)
  }

  return (
    <div className={styles.pane}>
      <div className={styles.header}>
        <span className={styles.label}>Live preview</span>
        <button className={styles.printBtn} onClick={handlePrint}>
          <DownloadIcon />
          Download PDF
        </button>
      </div>
      <div className={styles.scroll}>
        <ResumePreview ref={resumeRef} data={data} />
      </div>
    </div>
  )
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}
