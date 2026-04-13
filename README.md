# 🧠 AI-Powered Lung Cancer Detection System

Lung cancer is one of the leading causes of death worldwide, where **early detection is critical for improving survival rates**. This project presents an **AI/ML-based web application** that analyzes CT scan images using deep learning to classify them into **Benign, Malignant, or Normal** categories.

The system integrates **machine learning with a full-stack architecture**, providing real-time predictions, risk analysis, and an interactive user interface.

---

## 🚀 Features

* 🔬 Deep Learning-based CT scan classification
* 🧠 AI-powered prediction with probability scores
* 📊 Risk analysis and visualization
* 🖼️ Image upload and preview
* ⚡ FastAPI backend for real-time inference
* 🎨 Modern React UI (dark + neon premium theme)
* 📱 Fully responsive (mobile + desktop)

---

## 📸 Screenshots

## 🏠 Home Page

### 🔝 Top Section

<p align="center">
  <img src="assets/hometop.png" width="800"/>
</p>

### 🔻 Bottom Section

<p align="center">
  <img src="assets/homebottom.png" width="800"/>
</p>

---

## 🔍 CT Scan Detector

### 📤 Before Prediction (Upload UI)

<p align="center">
  <img src="assets/detector_before.png" width="800"/>
</p>

---

### 🧠 AI Prediction Flow

#### Step 1

<p align="center">
  <img src="assets/detector_after1.png" width="800"/>
</p>

#### Step 2

<p align="center">
  <img src="assets/detector_after2.png" width="800"/>
</p>

#### Step 3 (Final Result)

<p align="center">
  <img src="assets/detector_after3.png" width="800"/>
</p>

---

## 📊 Dashboard

### 🔝 Top Section

<p align="center">
  <img src="assets/dashboardtop.png" width="800"/>
</p>

---

## 🏗️ Tech Stack

### 👨‍💻 Frontend

* React.js
* Tailwind CSS
* Framer Motion
* Recharts

### ⚙️ Backend

* FastAPI
* TensorFlow / Keras
* OpenCV
* NumPy

### 🤖 Machine Learning

* Convolutional Neural Network (CNN)
* Image Augmentation
* Class Balancing
* Multi-class Classification

---

## 📊 Dataset Used

🔗 Dataset: https://www.kaggle.com/datasets/hamdallak/the-iqothnccd-lung-cancer-dataset

### 🧠 Why This Dataset?

* Contains **real CT scan images**
* Includes **Benign, Malignant, and Normal classes**
* Helps model learn **subtle medical patterns**
* Suitable for **real-world AI healthcare applications**

### 🔥 Importance

This dataset enables:

* Early-stage cancer detection simulation
* Better generalization of deep learning models
* Realistic medical AI system development

---

## 🧠 How It Works

1. User uploads a CT scan image
2. Image is preprocessed (resize, normalization)
3. CNN model extracts features
4. Model predicts probabilities
5. System outputs:

   * Predicted class
   * Confidence score
   * Risk level

---

## 📁 Project Structure

```
Archive_Lung_Cancer/
│
├── frontend/
├── backend/
├── assets/
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 Clone Repository

```
git clone https://github.com/your-username/lung-cancer-detection.git
cd lung-cancer-detection
```

---

### 🔹 Backend Setup

```
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

---

### 🔹 Frontend Setup

```
cd frontend
npm install
npm start
```

---

## 🌐 API Endpoint

```
POST /predict
```

---

## 📌 Future Improvements

* Explainable AI (Grad-CAM)
* PDF medical report generation
* Cloud deployment
* Mobile app version

---

## ⚠️ Disclaimer

This project is for **educational purposes only** and is **not a substitute for professional medical diagnosis**.

---

## 👨‍💻 Author

**Nakul Sonkusare**
B.Tech EXTC | AI/ML Enthusiast

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
