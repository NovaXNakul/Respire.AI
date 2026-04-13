import cv2
import numpy as np
from tensorflow.keras.models import load_model

model = load_model("backend/lung_model.h5")

# 👉 CHANGE THIS PATH
img_path = "dataset/normal/Normal case (69).jpg"
img = cv2.imread(img_path)

if img is None:
    print("❌ Image not found!")
    exit()

img = cv2.resize(img, (128, 128))   # 🔥 match training size
img = img / 255.0
img = np.reshape(img, (1, 128, 128, 3))

prediction = model.predict(img)

class_names = ['benign', 'malignant', 'normal']
predicted_class = class_names[np.argmax(prediction)]
confidence = np.max(prediction)

print("Raw:", prediction)
print(f"Prediction: {predicted_class}, Confidence: {confidence:.2f}")