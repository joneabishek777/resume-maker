import { useState, useEffect } from 'react'
import { useToast } from './Toast'
import styles from './ApiKeyBar.module.css'

export default function ApiKeyBar() {
  const [key, setKey] = useState('')
  const [saved, setSaved] = useState(false)
  const { show } = useToast()

  useEffect(() => {
    const stored = localStorage.getItem('gemini_key')
    if (stored) { setKey(stored); setSaved(true) }
  }, [])

  const save = () => {
    if (!key.trim()) { show('Please enter a valid API key', 'error'); return }
    localStorage.setItem('gemini_key', key.trim())
    setSaved(true)
    show('API key saved!', 'success')
  }

  const clear = () => {
    localStorage.removeItem('gemini_key')
    setKey(''); setSaved(false)
    show('API key removed', 'info')
  }

  return (
    <div className={styles.bar}>
      <div className={styles.inputWrap}>
        <span className={styles.prefix}>🔑</span>
        <input
          type="password"
          value={key}
          onChange={e => { setKey(e.target.value); setSaved(false) }}
          placeholder="Paste your Gemini API key…"
          className={styles.input}
          onKeyDown={e => e.key === 'Enter' && save()}
        />
        {saved && <span className={styles.dot} title="Key saved" />}
      </div>
      <button className={styles.btn} onClick={saved ? clear : save}>
        {saved ? 'Clear' : 'Save'}
      </button>
    </div>
  )
}
