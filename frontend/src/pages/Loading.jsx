import LoadingMessages from '../components/LoadingMessages'
import styles from './Loading.module.css'

export default function Loading() {
  return (
    <div className={styles.container}>
      <div className={styles.glow} />

      <div className={styles.content}>
        <div className={styles.orb}>
          <div className={styles.orbInner} />
          <div className={styles.orbPulse} />
        </div>

        <h2 className={styles.title}>Analyzing your future</h2>
        <LoadingMessages />

        <p className={styles.note}>
          Running AI extraction + ML forecasting
        </p>
      </div>
    </div>
  )
}
