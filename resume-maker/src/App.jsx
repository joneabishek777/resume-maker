import Sidebar from './components/Sidebar'
import PreviewPane from './components/PreviewPane'
import { ToastProvider } from './components/Toast'
import { useResumeStore } from './hooks/useResumeStore'
import { useGemini } from './hooks/useGemini'
import styles from './App.module.css'

export default function App() {
  const store = useResumeStore()
  const gemini = useGemini()

  return (
    <div className={styles.app}>
      <Sidebar store={store} gemini={gemini} />
      <PreviewPane data={store.data} />
      <ToastProvider />
    </div>
  )
}
