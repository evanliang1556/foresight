import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js'
import { Radar } from 'react-chartjs-2'

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip)

const SCORE_KEYS = [
  'problem_clarity', 'solution_uniqueness', 'market_size', 'business_model',
  'competitive_moat', 'team_strength', 'technical_feasibility', 'traction',
  'scalability', 'go_to_market', 'financial_viability', 'vision_ambition',
]

const LABELS = [
  'Problem', 'Solution', 'Market', 'Biz Model',
  'Moat', 'Team', 'Technical', 'Traction',
  'Scale', 'GTM', 'Financials', 'Vision',
]

export default function RadarChart({ scores }) {
  const values = SCORE_KEYS.map((k) => scores[k] ?? 0)

  const data = {
    labels: LABELS,
    datasets: [{
      data: values,
      backgroundColor: 'rgba(124, 58, 237, 0.18)',
      borderColor: 'rgba(124, 58, 237, 0.9)',
      borderWidth: 2,
      pointBackgroundColor: 'rgba(6, 182, 212, 1)',
      pointBorderColor: '#0a0a0f',
      pointBorderWidth: 1.5,
      pointRadius: 3,
      pointHoverRadius: 5,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { display: false },
        grid: { color: 'rgba(255, 255, 255, 0.06)' },
        angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
        pointLabels: {
          color: 'rgba(144, 144, 168, 0.8)',
          font: { size: 10, family: "'Inter', sans-serif", weight: '500' },
        },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(19, 19, 31, 0.95)',
        borderColor: 'rgba(124, 58, 237, 0.3)',
        borderWidth: 1,
        titleColor: '#f0f0f5',
        bodyColor: '#a78bfa',
        callbacks: {
          label: (ctx) => ` ${ctx.raw} / 100`,
        },
      },
    },
  }

  return <Radar data={data} options={options} />
}
