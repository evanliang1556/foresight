import { useState, useEffect } from 'react'
import { LOADING_MESSAGES } from '../utils/constants'
import styles from './LoadingMessages.module.css'

export default function LoadingMessages() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex((i) => (i + 1) % LOADING_MESSAGES.length)
        setVisible(true)
      }, 300)
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  return (
    <p className={`${styles.message} ${visible ? styles.show : styles.hide}`}>
      {LOADING_MESSAGES[index]}
    </p>
  )
}
