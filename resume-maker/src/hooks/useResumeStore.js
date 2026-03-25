import { useState, useCallback } from 'react'

const initialData = {
  name: '',
  role: '',
  email: '',
  phone: '',
  location: '',
  github: '',
  linkedin: '',
  portfolio: '',
  summary: '',
  skillGroups: [],
  educations: [],
  experiences: [],
  projects: [],
  certifications: [],
  achievements: [],
}

function makeId() { return Date.now() + Math.random() }

export function useResumeStore() {
  const [data, setData] = useState(initialData)

  const update = useCallback((field, value) => {
    setData(prev => ({ ...prev, [field]: value }))
  }, [])

  const bulkUpdate = useCallback((fields) => {
    setData(prev => ({ ...prev, ...fields }))
  }, [])

  // generic list helpers
  const makeListHelpers = (key, template) => ({
    add: () => setData(prev => ({ ...prev, [key]: [...prev[key], { id: makeId(), ...template }] })),
    update: (id, field, value) => setData(prev => ({
      ...prev,
      [key]: prev[key].map(e => e.id === id ? { ...e, [field]: value } : e)
    })),
    remove: (id) => setData(prev => ({ ...prev, [key]: prev[key].filter(e => e.id !== id) })),
  })

  const education  = makeListHelpers('educations',     { type: 'degree', degree: '', school: '', location: '', date: '', grade: '', schoolName: '', schoolBoard: '', schoolClass: '12', schoolYear: '', schoolGrade: '' })
  const experience = makeListHelpers('experiences',    { title: '', company: '', date: '', desc: '' })
  const project    = makeListHelpers('projects',       { name: '', tech: '', date: '', desc: '', github: '', live: '' })
  const cert       = makeListHelpers('certifications', { name: '', issuer: '' })
  const achieve    = makeListHelpers('achievements',   { text: '' })
  const skillGroup = makeListHelpers('skillGroups',    { label: '', skills: '' })

  return {
    data, update, bulkUpdate,
    education, experience, project, cert, achieve, skillGroup,
  }
}
