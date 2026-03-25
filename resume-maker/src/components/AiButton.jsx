import styles from './AiButton.module.css'

export default function AiButton({ onClick, loading, label = 'AI enhance' }) {
  return (
    <button
      className={styles.btn}
      onClick={onClick}
      disabled={loading}
      type="button"
    >
      {loading
        ? <><span className="spinner" /> Writing…</>
        : <><StarIcon /> {label}</>
      }
    </button>
  )
}

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l2 7h7l-5.5 4 2 7L12 16l-5.5 4 2-7L3 9h7z" />
    </svg>
  )
}
