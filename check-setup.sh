#!/bin/bash
# Quick Test Checklist for Building Defect Detection System

echo "🧪 Building Defect Detection - Test Checklist"
echo "=============================================="
echo ""

# Check if directories exist
echo "Checking project structure..."
if [ -d "./backend" ] && [ -d "./BUILDING_Frontend/inspect-ai-suite-main" ]; then
    echo "✅ Project structure is correct"
else
    echo "❌ Project directories not found"
    exit 1
fi

# Check Python dependencies
echo ""
echo "Checking Python dependencies..."
if pip list | grep -q "fastapi\|tensorflow\|uvicorn"; then
    echo "✅ Python packages installed"
else
    echo "⚠️  Install Python packages: pip install -r backend/requirements.txt"
fi

# Check Node dependencies
echo ""
echo "Checking Node dependencies..."
if [ -d "./BUILDING_Frontend/inspect-ai-suite-main/node_modules" ]; then
    echo "✅ Node packages installed"
else
    echo "⚠️  Run: cd BUILDING_Frontend/inspect-ai-suite-main && npm install"
fi

# Check for key files
echo ""
echo "Checking for key files..."
files=(
    "backend/main.py"
    "backend/model_loader.py"
    "backend/utils.py"
    "models/defect_classifier.h5"
    "BUILDING_Frontend/inspect-ai-suite-main/src/pages/About.tsx"
    "BUILDING_Frontend/inspect-ai-suite-main/src/lib/api.ts"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file - MISSING"
    fi
done

echo ""
echo "🚀 READY TO RUN"
echo "=============="
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend"
echo "  uvicorn main:app --reload"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd BUILDING_Frontend/inspect-ai-suite-main"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:8080"
