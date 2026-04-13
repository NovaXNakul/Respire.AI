from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import cv2
from tensorflow.keras.models import load_model
from gradcam import get_gradcam
import base64

app = FastAPI()

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# LOAD MODEL (FIXED)
# =========================
model = load_model("lung_model.h5", compile=False)

# 🔥 CRITICAL FIX: force model build
dummy = np.zeros((1, 128, 128, 3), dtype=np.float32)
model.predict(dummy)

class_names = ['benign', 'malignant', 'normal']

print("🚀 MODEL LOADED")
print("🔍 MODEL LAYERS:")
for layer in model.layers:
    print(layer.name)

# =========================
# ROUTES
# =========================

@app.get("/")
def home():
    return {"message": "Lung Cancer Detection API running 🚀"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()

    # =========================
    # IMAGE PROCESSING
    # =========================
    np_arr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    if img is None:
        return {"error": "Invalid image"}

    img = cv2.resize(img, (128, 128))

    # Save original for heatmap overlay
    original_img = img.copy()

    img = img.astype("float32") / 255.0
    img_input = np.expand_dims(img, axis=0)

    # =========================
    # PREDICTION
    # =========================
    prediction = model.predict(img_input)

    predicted_class = class_names[np.argmax(prediction)]
    confidence = float(np.max(prediction))

    # =========================
    # GRAD-CAM HEATMAP
    # =========================
    heatmap_base64 = None

    try:
        print("🔥 Running GradCAM...")

        heatmap = get_gradcam(
            model,
            img_input,
            last_conv_layer_name="conv2d_2"   # ✅ last conv layer from your model
        )

        if heatmap is not None:
            heatmap = cv2.resize(heatmap, (128, 128))

            _, buffer = cv2.imencode('.jpg', heatmap)
            heatmap_base64 = base64.b64encode(buffer).decode('utf-8')

            print("✅ Heatmap generated")
            print("📏 Length:", len(heatmap_base64))
        else:
            print("⚠️ Heatmap is None")

    except Exception as e:
        print("❌ GradCAM Error:", e)

    # =========================
    # RESPONSE
    # =========================
    return {
        "class": predicted_class,
        "confidence": confidence,
        "probabilities": prediction[0].tolist(),
        "heatmap": heatmap_base64
    }