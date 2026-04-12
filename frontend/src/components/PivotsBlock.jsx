import styles from "./PivotsBlock.module.css";

export default function PivotsBlock({ pivots }) {
  if (!pivots || pivots.length === 0) return null;

  return (
    <div className={styles.container}>
      {pivots.map((p, idx) => (
        <div key={idx} className={styles.pivotItem}>
          <div className={styles.iconWrap}>
            <span className="material-symbols-outlined">lightbulb</span>
          </div>
          <p className={styles.text}>{p}</p>
        </div>
      ))}
    </div>
  );
}
