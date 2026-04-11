import useAppStore from '../store/useAppStore'
import styles from './Landing.module.css'

export default function Landing() {
  const setPhase = useAppStore((s) => s.setPhase)

  return (
    <div className={styles.container}>
      <div className={styles.noise} />
      <div className={styles.glow} />

      <header className={styles.header}>
        <span className={styles.logo}>ForeSight AI</span>
        <span className={styles.badge}>Beta</span>
      </header>

      <main className={styles.main}>
        <div className={styles.eyebrow}>VC-Grade Startup Due Diligence</div>

        <h1 className={styles.headline}>
          Your startup,<br />
          <span className={styles.gradient}>analyzed.</span>
        </h1>

        <p className={styles.subline}>
          20 adaptive AI-driven questions. 12 VC scoring dimensions.
          ML predictions trained on 5,000 real startups. Your investment
          thesis — written like a partner at a16z.
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>12</span>
            <span className={styles.statLabel}>VC Dimensions</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>5yr</span>
            <span className={styles.statLabel}>Forecast Window</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>AI</span>
            <span className={styles.statLabel}>+ ML Hybrid</span>
          </div>
        </div>

        <button className={styles.cta} onClick={() => setPhase('questionnaire')}>
          Start Analysis
          <span className={styles.arrow}>→</span>
        </button>

        <p className={styles.disclaimer}>
          20 questions · ~5 minutes · No account required
        </p>
      </main>
    </div>
  )
}
