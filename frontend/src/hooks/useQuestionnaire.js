import { useEffect, useState } from 'react'
import { startInterview, getNextQuestion } from '../api/client'
import useAppStore from '../store/useAppStore'

export function useQuestionnaire(onComplete) {
  const {
    history,
    currentQuestion,
    currentCategory,
    questionNumber,
    totalQuestions,
    setCurrentQuestion,
    addToHistory,
  } = useAppStore()

  const [isLoadingQuestion, setIsLoadingQuestion] = useState(false)
  const [error, setError] = useState(null)

  // Fetch first question on mount
  useEffect(() => {
    async function init() {
      setIsLoadingQuestion(true)
      try {
        const data = await startInterview()
        setCurrentQuestion(data.question, data.category, data.question_number, data.total_questions)
      } catch (e) {
        setError('Failed to connect to backend. Is the server running?')
      } finally {
        setIsLoadingQuestion(false)
      }
    }
    init()
  }, [])

  const submitAnswer = async (text) => {
    if (!text.trim() || !currentQuestion) return

    const qa = { question: currentQuestion, answer: text.trim(), category: currentCategory }
    addToHistory(qa)
    const updatedHistory = [...history, qa]

    setIsLoadingQuestion(true)
    try {
      const data = await getNextQuestion(updatedHistory)
      if (data.done) {
        onComplete(updatedHistory)
      } else {
        setCurrentQuestion(data.question, data.category, data.question_number, data.total_questions)
      }
    } catch (e) {
      setError('Failed to get next question.')
    } finally {
      setIsLoadingQuestion(false)
    }
  }

  return {
    currentQuestion,
    currentCategory,
    questionNumber,
    totalQuestions,
    isLoadingQuestion,
    error,
    submitAnswer,
  }
}
