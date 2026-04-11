import { useState, useRef, useEffect } from 'react'
import { CATEGORY_LABELS } from '../utils/constants'
import styles from './QuestionCard.module.css'

export default function QuestionCard({ question, category, onSubmit, isLast, stepLabel }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    textareaRef.current?.focus()
  }, [question])

  const canSubmit = text.trim().length >= 5

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && canSubmit) {
      handleSubmit()
    }
  }

  const handleSubmit = () => {
    if (!canSubmit) return
    onSubmit(text)
    setText('')
  }

  const categoryLabel = category ? (CATEGORY_LABELS[category] || category) : null

  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <div className={styles.stepBadge}>{stepLabel}</div>
        {categoryLabel && <div className={styles.categoryBadge}>{categoryLabel}</div>}
      </div>

      <h2 className={styles.question}>{question}</h2>

      <textarea
        ref={textareaRef}
        className={styles.textarea}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your response..."
        rows={5}
      />

      <div className={styles.footer}>
        <span className={styles.hint}>
          {canSubmit
            ? <><span className={styles.hintKey}>⌘ Enter</span> to continue</>
            : 'Type your answer above'}
        </span>
        <button className={styles.btn} onClick={handleSubmit} disabled={!canSubmit}>
          {isLast ? 'Run Analysis' : 'Continue'}
          <span className={styles.arrow}>→</span>
        </button>
      </div>
    </div>
  )
}
