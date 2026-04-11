// Questions are now served by the backend API — no static array needed

export const LOADING_MESSAGES = [
  'Running due diligence...',
  'Scoring 12 VC dimensions...',
  'Analyzing market signals...',
  'Calibrating funding probability...',
  'Training the failure risk model...',
  'Consulting the deal memo...',
  'Stress-testing the business model...',
  'Generating investment thesis...',
]

export const CATEGORY_LABELS = {
  problem_clarity: 'Problem Clarity',
  solution_uniqueness: 'Solution Uniqueness',
  market_size: 'Market Size',
  business_model: 'Business Model',
  competitive_moat: 'Competitive Moat',
  team_strength: 'Team Strength',
  technical_feasibility: 'Technical Feasibility',
  traction: 'Traction & Validation',
  scalability: 'Scalability',
  go_to_market: 'Go-to-Market',
  financial_viability: 'Financial Viability',
  vision_ambition: 'Vision & Ambition',
}

export const GRADE_COLORS = {
  'A+': '#22d3ee', 'A': '#22d3ee', 'A-': '#22d3ee',
  'B+': '#a78bfa', 'B': '#a78bfa', 'B-': '#a78bfa',
  'C+': '#f59e0b', 'C': '#f59e0b', 'C-': '#f59e0b',
  'D+': '#f97316', 'D': '#f97316', 'D-': '#f97316',
  'F':  '#ef4444',
}
