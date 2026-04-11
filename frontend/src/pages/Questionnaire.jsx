import { useEffect, useState } from "react";
import { useAnalysis } from "../hooks/useAnalysis";
import { useQuestionnaire } from "../hooks/useQuestionnaire";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import useAppStore from "../store/useAppStore";
import styles from "./Questionnaire.module.css";

export default function Questionnaire() {
  const { setPhase } = useAppStore();
  const { run } = useAnalysis();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    currentQuestion,
    currentCategory,
    questionNumber,
    totalQuestions,
    isLoadingQuestion,
    error,
    submitAnswer,
  } = useQuestionnaire((completedHistory) => {
    run(completedHistory);
  });

  return (
    <div className={`${styles.container} ${mounted ? styles.mounted : ""}`}>
      <div className={styles.glowTop}></div>
      <div className={styles.glowBottom}></div>

      <header className={styles.header}>
        <button className={styles.back} onClick={() => setPhase("landing")}>
          <span className={styles.backIcon}>←</span> Foresight
        </button>
        <div className={styles.headerRight}>
          <span className={styles.modeTag}>Startup Analysis</span>
        </div>
      </header>

      <div className={styles.progressWrapper}>
        <ProgressBar current={questionNumber - 1} total={totalQuestions} />
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <main className={styles.main}>
        {isLoadingQuestion && !currentQuestion ? (
          <div className={styles.connecting}>
            <div className={styles.aiCore}>
              <div className={styles.aiCoreRing1}></div>
              <div className={styles.aiCoreRing2}></div>
              <div className={styles.aiCoreCenter}></div>
            </div>
            <p className={styles.typingText}>
              Connecting to analysis engine...
            </p>
          </div>
        ) : isLoadingQuestion ? (
          <div className={styles.connecting}>
            <div className={styles.aiCore}>
              <div className={styles.aiCoreRing1}></div>
              <div className={styles.aiCoreRing2}></div>
              <div className={styles.aiCoreCenter}></div>
            </div>
            <p className={styles.typingText}>
              AI is preparing your next question...
            </p>
          </div>
        ) : currentQuestion ? (
          <div className={styles.questionWrapper}>
            <QuestionCard
              key={questionNumber}
              question={currentQuestion}
              category={currentCategory}
              onSubmit={submitAnswer}
              isLast={questionNumber === totalQuestions}
              stepLabel={`${questionNumber} / ${totalQuestions}`}
            />
          </div>
        ) : null}
      </main>
    </div>
  );
}
