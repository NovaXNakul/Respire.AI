🧠 AI-Powered Lung Cancer Detection System

Lung cancer is one of the leading causes of death worldwide, where early detection plays a critical role in survival rates. However, manual analysis of CT scans is time-consuming and requires expert radiologists.

This project presents an AI/ML-based Lung Cancer Detection System that leverages deep learning to automatically classify CT scan images into Benign, Malignant, and Normal categories, assisting in faster and more accessible diagnostic support.

🚀 Features
🔬 Deep Learning-based CT scan classification
🧠 AI-powered prediction with probability scores
📊 Risk analysis with visual insights
🖼️ Image upload and preview
⚡ FastAPI backend for real-time inference
🎨 Modern React UI (dark + neon premium theme)
📱 Fully responsive (mobile + desktop)
🏗️ Tech Stack
👨‍💻 Frontend
React.js
Tailwind CSS
Framer Motion
Recharts
⚙️ Backend
FastAPI
TensorFlow / Keras
OpenCV
NumPy
🤖 Machine Learning
Convolutional Neural Network (CNN)
Image Augmentation
Class Balancing
Multi-class Classification
📊 Dataset Used

🔗 Dataset Link
[IQ-OTHNCCD Lung Cancer Dataset](https://www.kaggle.com/datasets/hamdallak/the-iqothnccd-lung-cancer-dataset)

🧠 Why This Dataset?

The IQ-OTHNCCD Lung Cancer Dataset was specifically chosen because:

🧬 It contains real CT scan images, making it suitable for medical AI applications
⚖️ Includes three clinically relevant classes:
Benign
Malignant
Normal
🌍 Represents diverse patient cases, improving model generalization
🧪 Designed for research in computer vision and healthcare AI
📈 Enables training of models for early-stage detection scenarios
🔥 Why This Dataset is Important

Unlike generic image datasets, this dataset:

Focuses on lung cancer-specific patterns
Helps the model learn subtle differences between benign and malignant tumors
Supports real-world diagnostic simulation
Aligns with the goal of building AI-assisted healthcare tools

👉 This makes it highly suitable for building practical, real-world AI diagnostic systems rather than just experimental models.

🧠 How It Works
User uploads a CT scan image
Image is preprocessed (resize, normalization)
CNN extracts features and predicts probabilities
Backend returns:
Predicted class
Confidence score
Probability distribution
Frontend visualizes:
Risk level
Prediction summary
Interactive charts
📊 Output Example
Prediction: Malignant
Confidence: 82.4%
Risk Level: High
Visualization: Probability chart + Risk meter
📁 Project Structure
Archive_Lung_Cancer/
│
├── frontend/        # React frontend
├── backend/         # FastAPI backend
├── model/           # Trained model (optional)
├── .gitignore
└── README.md
⚙️ Installation & Setup
🔹 Clone Repository
git clone https://github.com/your-username/lung-cancer-detection.git
cd lung-cancer-detection
🔹 Backend Setup
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
🔹 Frontend Setup
cd frontend
npm install
npm start
🌐 API Endpoint
POST /predict

Input: CT scan image
Output: Prediction, confidence, probability distribution

📌 Future Improvements
Explainable AI (Grad-CAM) visualization
PDF diagnostic report generation
Patient history tracking
Cloud deployment
Mobile app version
⚠️ Disclaimer

This project is for educational and research purposes only.
It is not a substitute for professional medical diagnosis.

👨‍💻 Author

Nakul Sonkusare
B.Tech EXTC | AI/ML Enthusiast

⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
