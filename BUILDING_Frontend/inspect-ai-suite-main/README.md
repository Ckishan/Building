# Building Defect Detection System - Frontend

A modern React + TypeScript web application for detecting structural defects in building images using AI.

## Features

- **Image Upload**: Drag & drop or click to upload building surface images
- **AI Analysis**: Real-time defect detection powered by deep learning
- **Detailed Results**: Confidence scores, severity levels, and recommendations
- **History Tracking**: View recent analysis results
- **Dark Mode**: Theme toggle for comfortable viewing

## Tech Stack

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Framer Motion
- **UI Components**: shadcn/ui (Radix UI)
- **HTTP Client**: Fetch API
- **State Management**: React Hooks

## Setup

```bash
# Install dependencies
npm install

# Start development server (port 8080)
npm run dev

# Build for production
npm run build

# Run tests
npm run test
```

## Backend Integration

The frontend connects to a FastAPI backend running at `http://127.0.0.1:8000`.

**Ensure the backend is running before using the application:**

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── UploadZone.tsx   # Image upload interface
│   ├── ResultCard.tsx   # Analysis results display
│   ├── HistoryList.tsx  # Recent analyses history
│   └── ui/              # shadcn/ui components
├── pages/               # Page components
│   ├── Index.tsx        # Main application page
│   └── NotFound.tsx     # 404 page
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── App.tsx              # Root component
```
