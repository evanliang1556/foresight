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

export const CATEGORY_HINTS = {
  problem_clarity:       'e.g. "Small restaurants lose 30% of revenue to no-shows — there\'s no affordable reservation management tool for them"',
  solution_uniqueness:   'e.g. "AI-powered scheduling that auto-fills cancellations via SMS — unlike OpenTable, no monthly fees or setup costs"',
  market_size:           'e.g. "600,000 independent restaurants in the US, average $200/yr spend on booking tools — ~$120M TAM"',
  business_model:        'e.g. "SaaS at $49/mo per restaurant, plus 2% transaction fee on pre-paid deposits"',
  competitive_moat:      'e.g. "Proprietary no-show prediction model trained on 2M reservations, plus exclusive POS integrations"',
  team_strength:         'e.g. "I ran ops at OpenTable for 4 years, co-founder built payments infra at Stripe"',
  technical_feasibility: 'e.g. "MVP is live — React Native app + Node API, 99.9% uptime over 3 months of beta"',
  traction:              'e.g. "42 paying restaurants, $8,400 MRR, 94% retention after 6 months"',
  scalability:           'e.g. "Fully cloud-native, onboarding is self-serve — we can add 1,000 restaurants without hiring more support"',
  go_to_market:          'e.g. "Direct sales to restaurant associations + referral program — CAC is $120, LTV is $1,800"',
  financial_viability:   'e.g. "Burn is $18K/mo, 14 months runway, gross margin 78% — break-even at 380 customers"',
  vision_ambition:       'e.g. "Become the operating system for independent restaurants globally — starting with bookings, expanding to inventory and payroll"',
}

export const GRADE_COLORS = {
  'A+': '#22d3ee', 'A': '#22d3ee', 'A-': '#22d3ee',
  'B+': '#a78bfa', 'B': '#a78bfa', 'B-': '#a78bfa',
  'C+': '#f59e0b', 'C': '#f59e0b', 'C-': '#f59e0b',
  'D+': '#f97316', 'D': '#f97316', 'D-': '#f97316',
  'F':  '#ef4444',
}
