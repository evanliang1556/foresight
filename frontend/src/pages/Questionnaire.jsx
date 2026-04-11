import { useAnalysis } from '../hooks/useAnalysis'
import { useQuestionnaire } from '../hooks/useQuestionnaire'
import QuestionCard from '../components/QuestionCard'
import ProgressBar from '../components/ProgressBar'
import useAppStore from '../store/useAppStore'
import styles from './Questionnaire.module.css'

export default function Questionnaire() {
  const { setPhase } = useAppStore()
  const { run } = useAnalysis()

  const {
    currentQuestion,
    currentCategory,
    questionNumber,
    totalQuestions,
    isLoadingQuestion,
    error,
    submitAnswer,
  } = useQuestionnaire((completedHistory) => {
    run(completedHistory)
  })

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.back} onClick={() => setPhase('landing')}>
          ← ForeSight AI
        </button>
        <span className={styles.modeTag}>Startup Analysis</span>
      </header>

      <ProgressBar current={questionNumber - 1} total={totalQuestions} />

      {error && <div className={styles.error}>{error}</div>}

      <main className={styles.main}>
        {isLoadingQuestion && !currentQuestion ? (
          <div className={styles.connecting}>
            <div className={styles.spinner} />
            <p>Connecting to analysis engine...</p>
          </div>
        ) : isLoadingQuestion ? (
          <div className={styles.connecting}>
            <div className={styles.spinner} />
            <p>AI is preparing your next question...</p>
          </div>
        ) : currentQuestion ? (
          <QuestionCard
            key={questionNumber}
            question={currentQuestion}
            category={currentCategory}
            onSubmit={submitAnswer}
            isLast={questionNumber === totalQuestions}
            stepLabel={`${questionNumber} / ${totalQuestions}`}
          />
        ) : null}
      </main>
    </div>
  )
}
