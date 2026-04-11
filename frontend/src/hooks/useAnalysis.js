import { useRef, useState } from 'react'
import { analyzeStartup } from '../api/client'
import useAppStore from '../store/useAppStore'

const MIN_LOADING_MS = 6000

export function useAnalysis() {
  const { setResult, setError, setPhase } = useAppStore()
  const [triggered, setTriggered] = useState(false)
  const apiDoneRef = useRef(false)
  const timerDoneRef = useRef(false)
  const resultRef = useRef(null)

  const maybeFinish = () => {
    if (apiDoneRef.current && timerDoneRef.current) {
      setResult(resultRef.current)
      setPhase('dashboard')
    }
  }

  const run = async (history) => {
    if (triggered) return
    setTriggered(true)
    setPhase('loading')

    setTimeout(() => {
      timerDoneRef.current = true
      maybeFinish()
    }, MIN_LOADING_MS)

    try {
      const data = await analyzeStartup(history)
      resultRef.current = data
      apiDoneRef.current = true
      maybeFinish()
    } catch (err) {
      const message =
        err?.response?.data?.detail || err.message || 'Analysis failed. Please try again.'
      setError(message)
      setPhase('error')
    }
  }

  return { run }
}
