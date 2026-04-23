from fastapi import FastAPI, File, UploadFile
from PIL import Image
import io
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

from model_loader import model
from utils import preprocess_image

app = FastAPI(title="Building Defect Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
CLASS_NAMES = [
    "Algae",
    "Major Crack",
    "Minor Crack",
    "Normal",
    "Peeling",
    "Spalling",
    "Stain"
]

@app.get("/")
def home():
    return {"message": "Building Defect Detection API is running"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    image_bytes = await file.read()
    image = Image.open(io.BytesIO(image_bytes))

    processed_image = preprocess_image(image)
    predictions = model.predict(processed_image)

    predicted_index = np.argmax(predictions)
    confidence = float(np.max(predictions))

    return {
        "defect_type": CLASS_NAMES[predicted_index],
        "confidence": round(confidence * 100, 2)
    }
