import { create } from 'zustand'

const useAppStore = create((set) => ({
  phase: 'landing',

  // Interview state
  history: [],
  currentQuestion: null,
  currentCategory: '',
  questionNumber: 0,
  totalQuestions: 20,

  // Results
  result: null,
  error: null,

  setPhase: (phase) => set({ phase }),

  setCurrentQuestion: (question, category, questionNumber, totalQuestions) =>
    set({ currentQuestion: question, currentCategory: category, questionNumber, totalQuestions }),

  addToHistory: (qa) =>
    set((state) => ({ history: [...state.history, qa] })),

  setResult: (result) => set({ result }),
  setError: (error) => set({ error }),

  reset: () => set({
    phase: 'landing',
    history: [],
    currentQuestion: null,
    currentCategory: '',
    questionNumber: 0,
    totalQuestions: 20,
    result: null,
    error: null,
  }),
}))

export default useAppStore
