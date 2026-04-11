#!/bin/bash
# ForeSight AI — First-time setup
# Run this ONCE after cloning. Then use ./start.sh to run the app.

set -e

echo "ForeSight AI — Setup"
echo ""

# 1. Python virtual environment
echo "[1/4] Creating Python virtual environment..."
python3.12 -m venv venv
echo "      Done."

# 2. Python dependencies
echo "[2/4] Installing Python dependencies..."
venv/bin/pip install -q -r backend/requirements.txt
echo "      Done."

# 3. Frontend dependencies
echo "[3/4] Installing frontend dependencies..."
cd frontend && npm install --silent && cd ..
echo "      Done."

# 4. .env file
echo "[4/4] Checking .env..."
if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "      Created backend/.env from template."
  echo ""
  echo "  ACTION REQUIRED: Open backend/.env and add your API key."
  echo "  - Get an OpenAI key at: platform.openai.com"
  echo "  - OR get a free Gemini key at: aistudio.google.com"
  echo "    (if using Gemini, set LLM_PROVIDER=gemini)"
  echo ""
else
  echo "      backend/.env already exists, skipping."
fi

echo "Setup complete. Once you've added your API key, run: ./start.sh"
