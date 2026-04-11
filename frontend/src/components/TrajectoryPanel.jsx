import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

function generateTrajectoryData(failureRisk, fundingProbability) {
  const riskYears = new Set()
  if (failureRisk > 0) {
    for (let i = 0; i < failureRisk; i++) {
      const year = ((fundingProbability * (i + 1) * 3) % 5) + 1
      riskYears.add(year)
    }
    let y = 1
    while (riskYears.size < Math.min(failureRisk, 5) && y <= 5) {
      riskYears.add(y)
      y++
    }
  }

  return Array.from({ length: 5 }, (_, i) => {
    const year = i + 1
    const base = 15 + (fundingProbability * 0.7) * (Math.log(year + 0.5) / Math.log(5.5))
    const viability = riskYears.has(year)
      ? Math.max(5, base - (20 + (year * 5) % 15))
      : base
    return {
      year: `Y${year}`,
      viability: Math.round(viability),
      baseline: Math.round(base),
      isRisk: riskYears.has(year),
    }
  })
}

const CustomDot = ({ cx, cy, payload }) => {
  if (!payload?.isRisk) {
    return <circle cx={cx} cy={cy} r={3} fill="#06b6d4" stroke="#0a0a0f" strokeWidth={2} />
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={6} fill="#ec4899" stroke="#0a0a0f" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={10} fill="none" stroke="#ec4899" strokeWidth={1} opacity={0.4} />
    </g>
  )
}

export default function TrajectoryPanel({ failureRisk, fundingProbability }) {
  const data = generateTrajectoryData(failureRisk, fundingProbability)

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="trajectoryGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" />
        <XAxis
          dataKey="year"
          stroke="rgba(255,255,255,0.1)"
          tick={{ fill: 'rgba(144,144,168,0.6)', fontSize: 11 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
        />
        <YAxis
          domain={[0, 100]}
          stroke="rgba(255,255,255,0.1)"
          tick={{ fill: 'rgba(144,144,168,0.4)', fontSize: 10 }}
          axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
          label={{ value: 'Viability', angle: -90, position: 'insideLeft',
            style: { fill: 'rgba(144,144,168,0.4)', fontSize: 11 } }}
        />
        <Tooltip
          contentStyle={{
            background: 'rgba(10,10,15,0.95)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 8, color: '#f0f0f5', fontFamily: 'Inter', fontSize: 12,
          }}
          labelStyle={{ color: '#06b6d4' }}
          formatter={(v, name) => [v, name === 'viability' ? 'Viability' : 'Baseline']}
        />
        <Area type="monotone" dataKey="baseline" stroke="rgba(255,255,255,0.06)"
          fill="none" strokeDasharray="4 4" dot={false} />
        <Area type="monotone" dataKey="viability" stroke="#06b6d4" strokeWidth={2}
          fill="url(#trajectoryGrad)" dot={<CustomDot />}
          activeDot={{ r: 5, fill: '#06b6d4', stroke: '#0a0a0f', strokeWidth: 2 }} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
