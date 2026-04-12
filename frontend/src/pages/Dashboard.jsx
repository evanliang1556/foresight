import useAppStore from '../store/useAppStore'
import RadarChart from '../components/RadarChart'
import StatBlock from '../components/StatBlock'
import NarrativeBlock from '../components/NarrativeBlock'
import TrajectoryPanel from '../components/TrajectoryPanel'
import SimilarCompaniesBlock from '../components/SimilarCompaniesBlock'
import PivotsBlock from '../components/PivotsBlock'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const { result, reset } = useAppStore()
  if (!result) return null

  const { scores, predictions, narrative, letter_grade, gemini_powered, pivots } = result

  const handleExportPDF = () => {
    const element = document.getElementById('dashboard-content');
    const opt = {
      margin:       10,
      filename:     'startup-pitch-memo.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    window.html2pdf().set(opt).from(element).save();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.logo}>Foresight</span>
          <span className={styles.headerTag}>Startup Analysis Report</span>
          {gemini_powered && (
            <span className={styles.aiTag}>AI-Powered</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className={styles.restart} onClick={handleExportPDF} style={{ background: 'var(--bg-card-hover)', color: 'var(--text-primary)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '1rem', verticalAlign: 'middle', marginRight: '0.25rem' }}>download</span>
            Pitch Memo
          </button>
          <button className={styles.restart} onClick={reset}>Start Over</button>
        </div>
      </header>

      <main className={styles.main} id="dashboard-content">
        <div className={styles.topRow}>
          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>12-Category Scorecard</h2>
            <p className={styles.sectionSub}>VC evaluation dimensions</p>
            <div className={styles.chartWrap}>
              <RadarChart scores={scores} />
            </div>
          </section>

          <section className={styles.card}>
            <h2 className={styles.sectionTitle}>Oracle Predictions</h2>
            <p className={styles.sectionSub}>ML model trained on 5,000 real startups</p>
            <StatBlock predictions={predictions} letter_grade={letter_grade} />
          </section>
        </div>

        <section className={styles.card}>
          <h2 className={styles.sectionTitle}>5-Year Viability Trajectory</h2>
          <p className={styles.sectionSub}>
            Based on {predictions.funding_probability}% funding probability
            · {predictions.failure_risk} failure risk events predicted
          </p>
          <TrajectoryPanel
            failureRisk={predictions.failure_risk}
            fundingProbability={predictions.funding_probability}
          />
        </section>

        <section className={styles.card}>
          <h2 className={styles.sectionTitle}>Investment Thesis</h2>
          <p className={styles.sectionSub}>
            AI-generated deal memo based on your interview
          </p>
          <NarrativeBlock narrative={narrative} />
          {pivots && pivots.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <h3 className={styles.sectionTitle} style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Tactical Next Steps</h3>
              <p className={styles.sectionSub}>Recommended maneuvers to patch critical vulnerabilities</p>
              <PivotsBlock pivots={pivots} />
            </div>
          )}
        </section>

        <section className={styles.card}>
          <h2 className={styles.sectionTitle}>Inspirational Role Models</h2>
          <p className={styles.sectionSub}>
            Successful Y Combinator startups with similar visions or business models
          </p>
          <SimilarCompaniesBlock companies={result.similar_companies} />
        </section>
      </main>
    </div>
  )
}
