# Building Defect Detection System - Setup & Run Guide

## 📋 Project Overview

A full-stack AI application for detecting building defects from images using:
- **Backend**: FastAPI (Python) with TensorFlow deep learning model
- **Frontend**: Modern React web app with shadcn/ui components

---

## ✅ Prerequisites

Before running the project, ensure you have:
- **Python 3.8+** installed
- **Node.js 18+** & npm installed
- Backend dependencies installed
- Model file (`defect_classifier.h5`) present

---

## 🚀 Running the Application

### Step 1: Start the Backend

```bash
# Navigate to the backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn main:app --reload
```

**Expected output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

The backend will be available at: **http://127.0.0.1:8000**

### Step 2: Start the Frontend

In a **new terminal**, navigate to the frontend directory:

```bash
# Navigate to the frontend directory
cd BUILDING_Frontend/inspect-ai-suite-main

# Install dependencies (if not already installed)
npm install

# Start the development server
npm run dev
```

**Expected output:**
```
  VITE v5.4.19  ready in 123 ms

  ➜  Local:   http://localhost:8080/
  ➜  press h + enter to show help
```

The frontend will be available at: **http://localhost:8080**

---

## 🎯 Using the Application

1. Open **http://localhost:8080** in your browser
2. Upload a building surface image (JPG, PNG, WebP, etc.)
3. Click the **Analyze** button
4. View the defect detection results including:
   - Defect type (Crack, Moisture, Paint Deterioration, etc.)
   - Confidence percentage
   - Severity level
   - Recommendations for remediation
5. View your analysis history at the bottom

---

## 🔧 Configuration

### Backend API URL

The frontend is configured to connect to the backend at `http://127.0.0.1:8000`.

If you need to change this, edit [src/lib/api.ts](src/lib/api.ts):

```typescript
const API_BASE_URL = "http://127.0.0.1:8000"; // Change this line
```

### Model Path

The backend expects the trained model at `../models/defect_classifier.h5`.

Ensure the file exists before running the backend. If you have it in a different location, update [backend/model_loader.py](backend/model_loader.py):

```python
MODEL_PATH = "../models/defect_classifier.h5"  # Change this path
```

---

## 📦 Build for Production

### Frontend Build

```bash
cd BUILDING_Frontend/inspect-ai-suite-main
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy Frontend

The built frontend can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3
- GitHub Pages
- etc.

### Deploy Backend

For production, use a production ASGI server instead of `uvicorn`:

```bash
# Using Gunicorn with Uvicorn workers
pip install gunicorn
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

---

## 🛑 Troubleshooting

### Issue: "Failed to connect to backend"

**Solution**: Ensure the backend is running:
```bash
cd backend
uvicorn main:app --reload
```

### Issue: "Model file not found"

**Solution**: Check that the model exists:
```bash
ls models/defect_classifier.h5
```

If missing, retrain the model using [notebooks/training.ipynb](notebooks/training.ipynb).

### Issue: Port already in use

**For backend (port 8000)**:
```bash
uvicorn main:app --reload --port 8001
```
Then update the frontend API URL accordingly.

**For frontend (port 8080)**:
```bash
npm run dev -- --port 8081
```

### Issue: Module import errors

**Python**:
```bash
pip install --upgrade -r requirements.txt
```

**Node.js**:
```bash
npm install
npm run build
npm run dev
```

---

## 🧪 Testing

### Frontend Tests

```bash
cd BUILDING_Frontend/inspect-ai-suite-main
npm run test                  # Run tests once
npm run test:watch          # Run tests in watch mode
```

### Linting

```bash
npm run lint                # Check for linting errors
```

---

## 📚 API Documentation

### Backend Endpoints

#### Health Check
```bash
GET http://127.0.0.1:8000/
```

#### Predict Defect
```bash
POST http://127.0.0.1:8000/predict
Content-Type: multipart/form-data

Body: file (image file)

Response:
{
  "defect_type": "Major Crack",
  "confidence": 94.2
}
```

---

## 🎨 Frontend Features

- **Drag & Drop Upload**: Easy image upload interface
- **Real-time Analysis**: Immediate defect detection
- **Dark Mode**: Theme toggle for comfortable viewing
- **History Tracking**: View up to 6 recent analyses
- **Responsive Design**: Works on desktop and mobile
- **Error Handling**: Clear error messages for debugging

---

## 📂 Project Structure

```
Building/
├── backend/
│   ├── main.py                    # FastAPI application
│   ├── model_loader.py            # Model loading logic
│   ├── utils.py                   # Image preprocessing
│   └── requirements.txt           # Python dependencies
│
├── BUILDING_Frontend/
│   └── inspect-ai-suite-main/
│       ├── src/
│       │   ├── components/        # React components
│       │   ├── pages/             # Page components
│       │   ├── lib/
│       │   │   └── api.ts         # Backend API calls
│       │   └── App.tsx            # Root component
│       ├── package.json           # Node dependencies
│       └── vite.config.ts         # Vite configuration
│
├── Building_Dataset/              # Training dataset
├── models/                        # Trained models
└── notebooks/                     # Training notebooks
```

---

## 🔐 Security Notes

- The backend has CORS enabled for all origins (`*`). For production, restrict this to your frontend domain.
- Update [backend/main.py](backend/main.py):

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Restrict to your domain
    allow_credentials=True,
    allow_methods=["POST"],
    allow_headers=["*"],
)
```

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review the backend/frontend logs for error messages
3. Ensure all dependencies are properly installed

---

## 📝 License

This project is provided as-is for structural defect detection purposes.
