import useAppStore from './store/useAppStore'
import Landing from './pages/Landing'
import Questionnaire from './pages/Questionnaire'
import Loading from './pages/Loading'
import Dashboard from './pages/Dashboard'

function ErrorScreen() {
  const { error, reset } = useAppStore()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '2rem', background: 'var(--bg-primary)' }}>
      <p style={{ color: '#fca5a5', fontSize: '1rem', maxWidth: '480px', textAlign: 'center' }}>
        Something went wrong: {error}
      </p>
      <button onClick={reset} style={{ padding: '0.65rem 1.5rem', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: '100px', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}>
        Try Again
      </button>
    </div>
  )
}

export default function App() {
  const phase = useAppStore((s) => s.phase)

  if (phase === 'questionnaire') return <Questionnaire />
  if (phase === 'loading') return <Loading />
  if (phase === 'dashboard') return <Dashboard />
  if (phase === 'error') return <ErrorScreen />
  return <Landing />
}
