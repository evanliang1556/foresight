import useAppStore from "../store/useAppStore";
import styles from "./Landing.module.css";

export default function Landing() {
  const setPhase = useAppStore((s) => s.setPhase);

  return (
    <div className={styles.container}>
      <div className={styles.noise} />
      <div className={styles.glow} />

      <header className={styles.header}>
        <span className={styles.logo}>Foresight</span>
      </header>

      <main className={styles.main}>
        <div className={styles.eyebrow}>
          See your startup the way investors do
        </div>

        <h1 className={styles.headline}>
          Your startup,
          <br />
          <span className={styles.gradient}>analyzed.</span>
        </h1>

        <p className={styles.subline}>
          20 adaptive questions. 12 dimensions investors care about. A
          structured analysis of your startup, idea to execution.
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>12</span>
            <span className={styles.statLabel}>VC Dimensions</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>5 Years</span>
            <span className={styles.statLabel}>Projection Window</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>5000+</span>
            <span className={styles.statLabel}>Startup Data</span>
          </div>
        </div>

        <button
          className={styles.cta}
          onClick={() => setPhase("questionnaire")}
        >
          Start Analysis
          <span className={styles.arrow}>→</span>
        </button>

        <p className={styles.disclaimer}>
          20 questions · 5 minutes · No account required
        </p>
      </main>
    </div>
  );
}
