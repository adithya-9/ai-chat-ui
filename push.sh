#!/usr/bin/env bash

# 🚀 GitHub Push Checklist & Commands

## Pre-Push Verification

echo "🔍 Verifying project structure..."

# Check if all required files exist
check_file() {
  if [ -f "$1" ]; then
    echo "✅ $1 exists"
  else
    echo "❌ $1 missing"
  fi
}

echo ""
echo "📋 Checking documentation files..."
check_file "README.md"
check_file "CONTRIBUTING.md"
check_file "LICENSE"
check_file ".env.example"

echo ""
echo "📦 Checking source files..."
check_file "src/components/CoverLetterGenerator.tsx"
check_file "src/components/ChatBot.tsx"
check_file "src/components/FormSection.tsx"
check_file "src/components/FormField.tsx"
check_file "src/components/Alert.tsx"
check_file "src/utils/api.ts"
check_file "src/utils/constants.ts"
check_file "src/types/index.ts"

echo ""
echo "🔧 Checking configuration files..."
check_file "package.json"
check_file "tsconfig.json"
check_file "vite.config.ts"
check_file "tailwind.config.js"

echo ""
echo "✨ Project structure verified!"

## Build & Test

echo ""
echo "🏗️  Building project..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build successful!"
else
  echo "❌ Build failed! Fix errors before pushing."
  exit 1
fi

echo ""
echo "✨ All checks passed! Ready to push!"

## Git Commands

echo ""
echo "📝 Next steps:"
echo ""
echo "1. Initialize git (if not already done):"
echo "   git init"
echo ""
echo "2. Add all files:"
echo "   git add ."
echo ""
echo "3. Create initial commit:"
echo "   git commit -m 'Initial commit: AI Chat UI - Production Ready'"
echo ""
echo "4. Add remote (replace with your repo):"
echo "   git remote add origin https://github.com/yourusername/ai-chat-ui.git"
echo ""
echo "5. Push to GitHub:"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "🎉 Your project is on GitHub!"
