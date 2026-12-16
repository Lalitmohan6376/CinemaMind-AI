# 🎬 CinemaMind AI — Intelligent Entertainment Platformsssss

<p align="center">
  <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80" alt="CinemaMind AI Banner" width="100%" style="border-radius: 12px; max-height: 400px; object-fit: cover;" />
</p>

<p align="center">
  <strong>AI-Powered Recommendation, Deep Learning Analytics, and Visual Search Platform for Movies, Anime, and Web Series.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Machine_Learning-0F766E?style=for-the-badge&logo=scikitlearn&logoColor=white" alt="Machine Learning" />
  <img src="https://img.shields.io/badge/Deep_Learning-7C3AED?style=for-the-badge&logo=keras&logoColor=white" alt="Deep Learning" />
  <img src="https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white" alt="TensorFlow" />
  <img src="https://img.shields.io/badge/Keras-D00000?style=for-the-badge&logo=keras&logoColor=white" alt="Keras" />
  <img src="https://img.shields.io/badge/Sentence_Transformers-F59E0B?style=for-the-badge&logo=huggingface&logoColor=black" alt="Sentence Transformers" />
  <img src="https://img.shields.io/badge/FAISS-Vector_Search-00599C?style=for-the-badge&logo=meta&logoColor=white" alt="FAISS" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
</p>

---

## 🌟 Overview

**CinemaMind AI** is a full-stack artificial intelligence platform for movie, anime, and web series discovery and analytics. It combines **Machine Learning**, **Deep Learning (TensorFlow & Keras)**, **Sentence Transformers**, and **FAISS Vector Search** with a responsive **React, HTML, CSS** frontend and **Flask** backend to deliver semantic recommendations, box office predictions, sentiment analysis, visual poster search, and AI chat assistance.

---

## ✨ Key Features

| Feature | Description | Core Technology |
| :--- | :--- | :--- |
| 🍿 **Movie Recommendations** | Semantic search and genre-aware ranking across 1M+ movies. | `Sentence Transformers` + `FAISS` |
| 🌸 **Anime Discovery Studio** | Story and theme-based anime recommendations with franchise grouping. | `Sentence Transformers` + `FAISS` |
| 📺 **Web Series Matcher** | Multi-season series discovery matched by plot and genre embeddings. | `Sentence Transformers` + `FAISS` |
| 🖼️ **Poster Visual Search** | Upload any movie poster to find visually and thematically similar films. | `MobileNetV2` (`Keras`) + `FAISS` |
| 💰 **Box Office Revenue Prediction** | Deep regression model predicting lifetime box office gross. | `TensorFlow` / `Keras` + `Scikit-learn` |
| 🏆 **Movie Success Classifier** | Predicts whether a film will perform as *Hit*, *Average*, or *Flop*. | `TensorFlow` / `Keras` Classifier |
| 🎭 **Review Sentiment Analysis** | Analyzes viewer reviews and classifies sentiment as *Positive* or *Negative*. | `Bi-LSTM` (`TensorFlow` / `Keras`) |
| 📝 **Overview Summarization** | Condenses long movie synopses into crisp summaries. | `Groq LLM API` |
| 🤖 **AI Cinema Concierge** | Context-aware RAG chatbot for plot breakdowns and recommendations. | `FAISS` Retrieval + `Groq API` |
| 📊 **Engine Telemetry & Feedback** | Live system pipeline overview and community review/rating storage. | `React` + `Flask` + `MySQL` |

---

## 🛠️ Technology Stack

### 🧠 AI, Machine Learning & Deep Learning
* **Language:** Python
* **Deep Learning:** TensorFlow & Keras (Bi-LSTM NLP, Regression & Classification Neural Networks, MobileNetV2)
* **Machine Learning & Data:** Scikit-learn, Pandas, NumPy, Joblib
* **Embeddings & Vector Search:** Sentence Transformers (`BAAI/bge-small-en-v1.5` / FastEmbed), FAISS
* **LLM & RAG:** Groq API

### ⚙️ Backend & Database
* **Backend Framework:** Flask, Flask-CORS, Gunicorn
* **Database:** MySQL (with SQLAlchemy ORM & local SQLite fallback)

### 🎨 Frontend
* **Core:** React, JavaScript, HTML, CSS
* **Routing & UI:** React Router, Responsive CSS, Theme Switcher, Animations

---

## 🏗️ System Architecture

```
                    ┌──────────────────────────────────────────┐
                    │           CinemaMind AI Frontend         │
                    │          (React • HTML • CSS)            │
                    └────────────────────┬─────────────────────┘
                                         │ REST API
                                         ▼
                    ┌──────────────────────────────────────────┐
                    │          Flask Backend (app.py)          │
                    └───────┬────────────┬────────────┬────────┘
                            │            │            │
            ┌───────────────┴───┐ ┌──────┴──────┐ ┌───┴────────────────┐
            │ Deep Learning &   │ │ Sentence    │ │   MySQL Database   │
            │ Machine Learning  │ │ Transformers│ │   (SQLAlchemy)     │
            │ • Bi-LSTM (Keras) │ │ & FAISS     │ │ • Review History   │
            │ • Revenue DNN     │ │ • Movies    │ │ • Predictions Log  │
            │ • Success Model   │ │ • Anime     │ │ • User Feedback    │
            │ • MobileNetV2     │ │ • Series    │ └────────────────────┘
            └───────────────────┘ └─────────────┘
```

---

## 📁 Project Structure

```plaintext
CinemaMind-AI/
├── backend/                        # Flask API & ML inference server
│   ├── indexes/                    # FAISS vector indexes & CSV datasets
│   │   ├── Anime_data/
│   │   ├── movies_data/
│   │   ├── poster_data/
│   │   └── webseries_data/
│   ├── models/                     # Trained Keras models, scalers & tokenizers
│   ├── prediction/                 # Sentiment, revenue, success & overview pipelines
│   ├── rag/                        # RAG movie chatbot
│   ├── recommendation/             # Movie, anime, web series & poster recommenders
│   ├── tables/                     # SQLAlchemy database models
│   ├── app.py                      # Flask server entry point
│   └── requirements.txt            # Python dependencies
├── Datasets/                       # Raw and processed training datasets
├── frontend/                       # React, HTML & CSS web application
│   └── src/
│       ├── components/             # Navbar, Footer, Chatbot, SearchModal, Icons, Toast
│       ├── constants/              # Route & studio configuration
│       └── pages/                  # Discovery, AI Studio, Dashboard & Feedback pages
├── Notebooks/                      # Jupyter Notebooks for model training & indexing
└── README.md                       # Project documentation
```

---

## 🚀 Quick Start Guide

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Lalitmohan6376/CinemaMind-AI.git
cd CinemaMind-AI
git lfs pull
```

### 2️⃣ Backend Setup (Python & Flask)
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create `backend/.env` (see `backend/.env.example`):
```env
MYSQL_USER=your_mysql_user
MYSQL_PASSWORD=your_mysql_password
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=cinemamind_ai
GROQ_API_KEY=your_groq_api_key
```

Run the Flask server:
```bash
python app.py
```
*Backend runs on `http://localhost:5000`.*

### 3️⃣ Frontend Setup (React, HTML & CSS)
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`.*

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/health` | Backend health and status check |
| `POST` | `/movie-recommend` | Semantic movie recommendations |
| `POST` | `/anime-recommend` | Theme & genre-based anime recommendations |
| `POST` | `/webseries-recommend` | Web series similarity matching |
| `POST` | `/poster-recommend` | Visual & text hybrid poster search |
| `POST` | `/review` | Bi-LSTM sentiment classification |
| `POST` | `/revenue` | Box office revenue prediction |
| `POST` | `/sucess` | Commercial success classification (*Hit / Average / Flop*) |
| `POST` | `/overview` | AI plot overview summarization |
| `POST` | `/chat` | RAG movie chatbot assistant |
| `POST` | `/feedback` | Save user ratings & feedback |

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m "Add AmazingFeature"`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the **MIT License**.

<p align="center">
  Built with ❤️ by <a href="https://github.com/Lalitmohan6376"><strong>Lalit Mohan</strong></a>
</p>
