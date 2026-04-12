import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://wildhacks26-production.up.railway.app',
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
})

export async function startInterview() {
  const res = await api.get('/api/start')
  return res.data
}

export async function getNextQuestion(history) {
  const res = await api.post('/api/next-question', { history })
  return res.data
}

export async function analyzeStartup(history) {
  const res = await api.post('/api/analyze', { history })
  return res.data
}

export default api
