import { useState, useCallback, useEffect } from 'react'
import styles from './Toast.module.css'

let _show = null

export function useToast() {
  const show = useCallback((msg, type = 'info') => {
    if (_show) _show(msg, type)
  }, [])
  return { show }
}

export function ToastProvider() {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    _show = (msg, type) => {
      setToast({ msg, type })
      setTimeout(() => setToast(null), 3000)
    }
    return () => { _show = null }
  }, [])

  if (!toast) return null

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      {toast.type === 'success' && <span className={styles.icon}>✓</span>}
      {toast.type === 'error' && <span className={styles.icon}>✕</span>}
      {toast.msg}
    </div>
  )
}
