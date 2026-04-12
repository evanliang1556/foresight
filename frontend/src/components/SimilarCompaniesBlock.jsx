import styles from "./SimilarCompaniesBlock.module.css";

export default function SimilarCompaniesBlock({ companies }) {
  if (!companies || companies.length === 0) return null;

  return (
    <div className={styles.grid}>
      {companies.map((co, i) => (
        <div key={i} className={styles.card}>
          <div className={styles.header}>
            <h3 className={styles.name}>{co.name}</h3>
            <span className={`${styles.status} ${co.status === 'Acquired' ? styles.statusAcquired : styles.statusActive}`}>
              {co.status}
            </span>
          </div>
          <p className={styles.oneLiner}>{co.one_liner}</p>
        </div>
      ))}
    </div>
  );
}
