import { GRADE_COLORS } from '../utils/constants'
import styles from './StatBlock.module.css'

export default function StatBlock({ predictions, letter_grade }) {
  const { funding_probability, failure_risk } = predictions
  const gradeColor = GRADE_COLORS[letter_grade] || '#9090a8'

  return (
    <div className={styles.stack}>
      <div className={styles.gradeCard} style={{ '--grade-color': gradeColor }}>
        <div className={styles.label}>Overall Grade</div>
        <div className={styles.grade} style={{ color: gradeColor }}>{letter_grade}</div>
        <div className={styles.gradeDesc}>Across 12 VC dimensions</div>
      </div>

      <div className={styles.row}>
        <div className={styles.miniCard}>
          <div className={styles.miniLabel}>Funding Probability</div>
          <div className={styles.miniNum}>{funding_probability}%</div>
          <FundingBar pct={funding_probability} />
        </div>

        <div className={styles.miniCard}>
          <div className={styles.miniLabel}>Failure Risk Events</div>
          <div className={styles.miniNum}>{failure_risk}</div>
          <div className={styles.miniSub}>over 5 years</div>
          <RiskDots count={failure_risk} />
        </div>
      </div>
    </div>
  )
}

function FundingBar({ pct }) {
  const color = pct >= 65 ? '#22d3ee' : pct >= 40 ? '#f59e0b' : '#ef4444'
  return (
    <div style={{ marginTop: '0.5rem' }}>
      <div style={{ height: '4px', background: 'rgba(255,255,255,0.07)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: '2px', transition: 'width 1s ease' }} />
      </div>
      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {pct >= 65 ? 'Fundable' : pct >= 40 ? 'Developing' : 'Needs Work'}
      </div>
    </div>
  )
}

function RiskDots({ count }) {
  return (
    <div style={{ display: 'flex', gap: '3px', marginTop: '0.5rem', flexWrap: 'wrap' }}>
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: i < count
            ? `hsl(${360 - i * 20}, 80%, 60%)`
            : 'rgba(255,255,255,0.08)',
          transition: `background 0.2s ${i * 0.04}s`,
        }} />
      ))}
    </div>
  )
}
