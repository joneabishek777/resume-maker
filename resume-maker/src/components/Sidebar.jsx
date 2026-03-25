import { useState } from 'react'
import ApiKeyBar from './ApiKeyBar'
import BasicsForm from './BasicsForm'
import EducationForm from './EducationForm'
import ExperienceForm from './ExperienceForm'
import SkillsForm from './SkillsForm'
import ProjectsForm from './ProjectsForm'
import CertAchieveForm from './CertAchieveForm'
import { useToast } from './Toast'
import styles from './Sidebar.module.css'

const TABS = [
  { id: 'basics',   label: 'Basics' },
  { id: 'edu',      label: 'Edu' },
  { id: 'skills',   label: 'Skills' },
  { id: 'exp',      label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'extra',    label: 'Extra' },
]

export default function Sidebar({ store, gemini }) {
  const [activeTab, setActiveTab] = useState('basics')
  const [generating, setGenerating] = useState(false)
  const { show } = useToast()
  const { data, update, bulkUpdate, education, experience, project, cert, achieve, skillGroup } = store

  const generateFull = async () => {
    if (!data.name || !data.role) { show('Fill in your name and role first', 'error'); return }
    setGenerating(true)
    const prompt = `Generate resume data for ${data.name}, a ${data.role}. Return ONLY valid JSON, no markdown, no backticks:
{
  "summary": "3 sentence professional summary",
  "skillGroups": [
    {"label": "Programming Languages", "skills": "skill1, skill2"},
    {"label": "Web Development", "skills": "skill1, skill2"},
    {"label": "Frameworks/Libraries", "skills": "skill1, skill2"},
    {"label": "Database", "skills": "skill1, skill2"}
  ]
}`
    const { text, error } = await gemini.call('full', prompt)
    if (error) { show(error, 'error'); setGenerating(false); return }
    try {
      const clean = text.replace(/```json|```/g, '').trim()
      const json = JSON.parse(clean)
      const updates = {}
      if (json.summary) updates.summary = json.summary
      if (json.skillGroups) updates.skillGroups = json.skillGroups.map(g => ({ id: Date.now() + Math.random(), ...g }))
      bulkUpdate(updates)
      show('Resume generated!', 'success')
    } catch { show('Could not parse AI response. Try again.', 'error') }
    setGenerating(false)
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.logo}>resume<span>.ai</span></div>
        <div className={styles.subtitle}>powered by Gemini · build smarter resumes</div>
      </div>

      <ApiKeyBar />

      <div className={styles.tabs}>
        {TABS.map(tab => (
          <button key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.formScroll}>
        {activeTab === 'basics'   && <BasicsForm data={data} update={update} gemini={gemini} />}
        {activeTab === 'edu'      && <EducationForm educations={data.educations} {...education} />}
        {activeTab === 'skills'   && <SkillsForm skillGroups={data.skillGroups} {...skillGroup} gemini={gemini} role={data.role} />}
        {activeTab === 'exp'      && <ExperienceForm experiences={data.experiences} {...experience} gemini={gemini} />}
        {activeTab === 'projects' && <ProjectsForm projects={data.projects} {...project} gemini={gemini} />}
        {activeTab === 'extra'    && <CertAchieveForm certifications={data.certifications} achievements={data.achievements} cert={cert} achieve={achieve} />}
      </div>

      <div className={styles.genWrap}>
        <button className={styles.genBtn} onClick={generateFull} disabled={generating}>
          {generating
            ? <><span className="spinner" style={{ borderTopColor: '#0D0D0F' }} /> Generating…</>
            : <><StarIcon /> Generate with AI</>}
        </button>
      </div>
    </aside>
  )
}

function StarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z" />
    </svg>
  )
}
