# 🏥 MedAI – AI-Powered Medical Diagnosis Platform

MedAI is a **full-stack medical AI system** that predicts diseases like **lung cancer, brain tumor, breat  cancer, and pneumonia** using trained machine learning models.  
The platform provides a simple React interface where users can upload scans, select a disease model, and view AI predictions in real time.

---

## 🧩 Project Overview

🚀 **Frontend:** React.js (Vite)  
⚙️ **Backend:** Node.js + Express  
🧠 **AI Models:** Python (.py) & TensorFlow/Keras  
🗄️ **Database (Optional):** PostgreSQL or local storage  

---



---

## ⚡ Tech Stack

| Layer | Technology Used | Description |
|:------|:----------------|:-------------|
| 🎨 Frontend | **React.js + Vite** | Fast, modern UI framework |
| 🧠 ML Models | **Python (TensorFlow/Keras)** | AI models for disease prediction |
| ⚙️ Backend | **Node.js + Express** | API layer connecting frontend ↔ ML scripts |
| 🔗 Communication | **REST API (JSON)** | Data exchange between frontend & backend |
| 🧾 Optional | **PostgreSQL** | For saving patient or result data |

---

## 🧰 Features

✅ Upload medical scans  
✅ Choose from 4 AI models  
✅ Get prediction output instantly  
✅ Lightweight backend (no heavy frameworks)  
✅ Modular structure for future model expansion  
✅ Ready for cloud deployment (Render, Vercel, or Heroku)

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/MedAI.git
cd MedAI
2️⃣ Setup Backend
cd backend
npm install
npm start


🟢 Server runs at http://localhost:5000

3️⃣ Setup Frontend
cd ../frontend
npm install
npm run dev


🟢 Frontend runs at http://localhost:3000

4️⃣ Test Prediction Flow

Open the frontend in your browser

Select a model (e.g. Lung Cancer)

Click Predict

Backend calls Python script and returns model output

🧠 Model Section (Currently Supported)
🩺 Model Name	🧪 Script	🔍 Task
Lung Cancer	predict_lung.py	Detect lung cancer from chest scans
Brain Tumor	predict_brain.py	Identify tumor in MRI scans
Skin Cancer	predict_skin.py	Classify skin lesion type
Pneumonia	predict_pneumonia.py	Detect pneumonia from X-rays
🧩 API Endpoints
Method	Endpoint	Description
POST	/api/predict/lung	Run Lung Cancer model
POST	/api/predict/brain	Run Brain Tumor model
POST	/api/predict/skin	Run Skin Cancer model
POST	/api/predict/pneumonia	Run Pneumonia model

Each route triggers a Python script via Node’s child_process.exec()
and returns JSON { output: "Model Prediction Result" }

🧑‍🏫 Tech Teaching (Concept Flow)
🧠 AI Model (Python)
     ↓
⚙️ Backend API (Node.js + Express)
     ↓
🌐 Frontend (React)
     ↓
👩‍⚕️ User Interface (Doctors / Students)


This structure teaches full-stack AI integration —
how ML models interact with a Node API and a React UI.

🧰 Future Scope

🩸 Add more disease models (Heart, Diabetes, etc.)

☁️ Integrate cloud storage for medical images

🔒 Implement user authentication (JWT or OAuth)

📊 Add visual analytics dashboard

🧬 Deploy full system to Render / AWS / GCP
