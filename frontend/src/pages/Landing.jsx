import useAppStore from "../store/useAppStore";
import styles from "./Landing.module.css";

export default function Landing() {
  const setPhase = useAppStore((s) => s.setPhase);

  return (
    <div className={styles.layoutContainer}>
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.navLogo}>Foresight</div>
          <div className={styles.navActions}>
            <button
              className={styles.navBtnPrimary}
              onClick={() => setPhase("questionnaire")}
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.heroEyebrow}>Internal Framework</span>
              <h1 className={styles.heroTitle}>
                Actionable AI <br />
                <span className={styles.gradientText}>Due Diligence</span>
              </h1>
              <p className={styles.heroText}>
                Our proprietary analysis engine conducts a dynamic interview and processes thousands of data points across twelve core dimensions to predict your startup's viability and market success.
              </p>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.visualContainer}>
                <img
                  className={styles.visualImage}
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtfR3i1L2JBULPQuxLmonEmOD_kegNAVxhU659kvgVGnB-5BUavRmgYetMWDR7FEeUD6Ep9Wi0tgypwVsGydB1AtK3voQSuJz-LUblkNRxKQjdyhxNISYIAUoqCzr_mL2mCghtIvspqwH9FnGeHtYfalvjz4vViWVKel-jbVuN1GMIXwhNgoPlGquWbg0PGBuyGoQSAJX2dj3EV02Cd-frVEwkZp7DVNumBNqLruCHgZg0ZcukrQr1BFMXqcwM2xKU5BiEGQRdhM0"
                  alt="Architectural visualization"
                />
                <div className={styles.visualOverlay}></div>
                <div className={styles.visualStats}>
                  <div className={styles.iconBox}>
                    <span className="material-symbols-outlined">query_stats</span>
                  </div>
                  <div>
                    <div className={styles.statsTitle}>Predictive Modeling</div>
                    <div className={styles.statsSubtitle}>Real-time analysis enabled</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Methodology */}
        <section className={styles.bentoSection}>
          <div className={styles.bentoGrid}>
            {/* Card 1 */}
            <div className={`${styles.bentoCard} ${styles.cardPrimary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">hub</span>
              </div>
              <h3 className={styles.cardTitle}>Market Penetration</h3>
              <p className={styles.cardText}>
                Quantifying addressable market distribution and early-stage network effects.
              </p>
            </div>
            {/* Card 2 */}
            <div className={`${styles.bentoCard} ${styles.cardSecondary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">monitoring</span>
              </div>
              <h3 className={styles.cardTitle}>Revenue Velocity</h3>
              <p className={styles.cardText}>
                Tracking the feasibility and projected speed of capturing early revenue models.
              </p>
            </div>
            {/* Card 3 (Wide) */}
            <div className={styles.bentoCardWide}>
              <div className={styles.wideContent}>
                <div className={`${styles.iconWrapper} ${styles.tertiary}`}>
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <h3 className={styles.cardTitleLg}>Market Sentiment</h3>
                <p className={styles.cardText}>
                  Natural Language Processing applied to dynamic survey responses to distill raw logic into actionable startup heatmaps.
                </p>
              </div>
              <div className={styles.wideTags}>
                <span className={styles.tag}>P/M Fit</span>
                <span className={styles.tag}>LLM Core</span>
              </div>
            </div>
            {/* Card 4 */}
            <div className={`${styles.bentoCard} ${styles.cardPrimary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">code</span>
              </div>
              <h3 className={styles.cardTitle}>Technical Moat</h3>
              <p className={styles.cardText}>
                Assessing engineering feasibility and proprietary defensibility of the product.
              </p>
            </div>
            {/* Card 5 */}
            <div className={`${styles.bentoCard} ${styles.cardSecondary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <h3 className={styles.cardTitle}>Financial Runway</h3>
              <p className={styles.cardText}>
                Scoring the burn rate expectations against anticipated funding models.
              </p>
            </div>
            {/* Card 6 */}
            <div className={`${styles.bentoCard} ${styles.cardTertiary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">groups</span>
              </div>
              <h3 className={styles.cardTitle}>Team Cohesion</h3>
              <p className={styles.cardText}>
                Measuring the background synergy and active participation of the core founding team.
              </p>
            </div>
            {/* Card 7 */}
            <div className={`${styles.bentoCard} ${styles.cardPrimary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">public</span>
              </div>
              <h3 className={styles.cardTitle}>Macro Trends</h3>
              <p className={styles.cardText}>
                Evaluating external economic indicators and tailwinds boosting the market cap.
              </p>
            </div>
            {/* Card 8 (Wide Bottom) */}
            <div className={styles.bentoCardWide}>
              <h3 className={styles.cardTitleLg}>Real-time Predictive Score</h3>
              <div className={styles.telemetryGrid}>
                <div>
                  <div className={`${styles.telemetryStat} ${styles.secondaryText}`}>12</div>
                  <div className={styles.telemetryLabel}>VC Dimensions</div>
                </div>
                <div>
                  <div className={`${styles.telemetryStat} ${styles.primaryText}`}>92%</div>
                  <div className={styles.telemetryLabel}>Data Accuracy</div>
                </div>
              </div>
            </div>

            {/* Remaining Dimensions */}
            <div className={`${styles.bentoCard} ${styles.cardSecondary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <h3 className={styles.cardTitle}>Growth Rate</h3>
              <p className={styles.cardText}>Speed of user growth versus historical sector benchmarks.</p>
            </div>
            <div className={`${styles.bentoCard} ${styles.cardTertiary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">architecture</span>
              </div>
              <h3 className={styles.cardTitle}>Scalability</h3>
              <p className={styles.cardText}>The technical backbone defining marginal cost per user.</p>
            </div>
            <div className={`${styles.bentoCard} ${styles.cardPrimary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">balance</span>
              </div>
              <h3 className={styles.cardTitle}>Risk Mitigation</h3>
              <p className={styles.cardText}>Legal, regulatory, and compliance risk assessments.</p>
            </div>
            <div className={`${styles.bentoCard} ${styles.cardSecondary}`}>
              <div className={styles.iconWrapper}>
                <span className="material-symbols-outlined">diamond</span>
              </div>
              <h3 className={styles.cardTitle}>Business Model</h3>
              <p className={styles.cardText}>Evaluating elasticity of willingness to pay and unit economics.</p>
            </div>
          </div>
        </section>

        {/* Detailed Methodology Section */}
        <section className={styles.dataSection}>
          <div className={styles.dataContainer}>
            <div className={styles.dataBody}>
              <h2 className={styles.dataTitle}>Automated Pipeline</h2>
              <p className={styles.dataText}>
                Foresight doesn't just ask questions; we architect your answers. Our backend runs a dynamic AI interview, normalizing your responses through a proprietary machine learning consensus model trained on historical failure data.
              </p>
              <div className={styles.dataSteps}>
                <div className={styles.dataStepItem}>
                  <div className={`${styles.stepNumber} ${styles.primaryText}`}>01</div>
                  <div>
                    <h4 className={styles.stepTitle}>Dynamic Generation</h4>
                    <p className={styles.cardText}>Responsive prompts leveraging Gemini/OpenAI models to drill down on weaknesses.</p>
                  </div>
                </div>
                <div className={styles.dataStepItem}>
                  <div className={`${styles.stepNumber} ${styles.secondaryText}`}>02</div>
                  <div>
                    <h4 className={styles.stepTitle}>Pattern Recognition</h4>
                    <p className={styles.cardText}>Filtering noise using predictive analytics trained on thousands of successful venture models.</p>
                  </div>
                </div>
                <div className={styles.dataStepItem}>
                  <div className={`${styles.stepNumber} ${styles.tertiaryText}`}>03</div>
                  <div>
                    <h4 className={styles.stepTitle}>Synthesis Core</h4>
                    <p className={styles.cardText}>Applying our 12 Dimensions framework to produce the final investment thesis.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.dataVisualDecoration}>
              <div className={styles.radarCircles}>
                <div className={`${styles.radarCircle} ${styles.circle1}`}></div>
                <div className={`${styles.radarCircle} ${styles.circle2}`}></div>
                <div className={`${styles.radarCircle} ${styles.circle3}`}></div>
                <div className={styles.centerIcon}>
                  <span className="material-symbols-outlined">analytics</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContainer}>
            <h2 className={styles.ctaTitle}>Ready to see the data in action?</h2>
            <p className={styles.ctaText}>Join the new era of intelligent analysis. Start your free trial today and explore the methodology in depth.</p>
            <div className={styles.ctaActions}>
              <button 
                className={styles.btnPrimary}
                onClick={() => setPhase("questionnaire")}
              >
                Get Started Now
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerLeft}>
            <div className={styles.footerLogo}>Foresight</div>
            <p className={styles.footerCopyright}>© 2026 Foresight Intelligence.</p>
          </div>
          <div className={styles.footerRight}>
          </div>
        </div>
      </footer>
    </div>
  );
}
