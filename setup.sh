#!/bin/bash

echo "🚀 Setting up DevOps Portfolio..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! You can now:"
    echo ""
    echo "   1. Start development server:"
    echo "      npm run dev"
    echo ""
    echo "   2. Build for production:"
    echo "      npm run build"
    echo ""
    echo "   3. Deploy to Vercel:"
    echo "      npm install -g vercel"
    echo "      vercel"
    echo ""
    echo "📖 For more information, check README.md and DEPLOYMENT.md"
else
    echo ""
    echo "❌ Installation failed. Please check the error messages above."
    exit 1
fi
