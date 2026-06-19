#!/bin/bash

# validate.sh - Automated Validation & Self-Healing Pipeline

# Make sure logs directory exists
mkdir -p logs
mkdir -p reports

echo "Running Playwright Tests..."
if npx playwright test > logs/playwright-exec.log 2>&1; then
    echo "Playwright tests passed successfully!"
    node scripts/self-heal.mjs
    exit 0
else
    echo "Playwright tests failed. Initializing self-healing and defect reporting..."
    node scripts/self-heal.mjs
    exit 1
fi
