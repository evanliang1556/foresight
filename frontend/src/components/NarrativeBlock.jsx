import { useState, useEffect, useRef } from 'react'
import styles from './NarrativeBlock.module.css'

const PARA_LABELS = ['The Present Self', 'The Near Arc', 'The Long Game']

export default function NarrativeBlock({ narrative }) {
  const paragraphs = narrative
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 3)

  return (
    <div className={styles.container}>
      {paragraphs.map((para, i) => (
        <NarrativeParagraph key={i} text={para} label={PARA_LABELS[i]} delay={i * 0.5} />
      ))}
    </div>
  )
}

function NarrativeParagraph({ text, label, delay }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        indexRef.current += 3
        if (indexRef.current >= text.length) {
          setDisplayed(text)
          setDone(true)
          clearInterval(interval)
        } else {
          setDisplayed(text.slice(0, indexRef.current))
        }
      }, 12)
      return () => clearInterval(interval)
    }, delay * 1000)
    return () => clearTimeout(timeout)
  }, [text, delay])

  return (
    <div className={styles.paragraph}>
      <div className={styles.paraLabel}>{label}</div>
      <p className={styles.paraText}>
        {displayed}
        {!done && <span className={styles.cursor}>|</span>}
      </p>
    </div>
  )
}
