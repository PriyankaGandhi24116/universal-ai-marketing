# 🚀 Universal AI Marketing Assistant

## 📌 About the Project

Universal AI Marketing Assistant is an AI-powered digital marketing platform designed to help businesses improve their marketing strategies, generate engaging content, analyze advertisements, understand customers, and measure campaign performance.

The platform combines Artificial Intelligence, Machine Learning, and OCR technology to provide intelligent digital marketing solutions.

## ✨ Features

### 1. AI Marketing Assistant
- Generate intelligent marketing strategies.
- Get business growth suggestions.
- Receive marketing recommendations.

### 2. AI Content Generator
- Generate social media captions and posts.
- Create advertisements and product descriptions.
- Support for 18 languages.
- Tone and target audience selection.
- AI hashtag generation.
- Call-to-action suggestions.
- SEO keyword generation.

### 3. Advertisement Text Extractor
- Extract text from advertisement images using OCR.
- Support English and Tamil text extraction.
- Clean extracted text.
- Analyze advertisement information.
- Generate hashtags.
- Generate AI advertisement summaries.

### 4. Customer Segmentation
- Upload customer CSV datasets.
- Apply K-Means clustering.
- Identify customer groups.
- Analyze customer characteristics.
- Generate marketing recommendations.

### 5. Campaign Performance Analyzer
- Calculate Click-Through Rate (CTR).
- Calculate Cost Per Click (CPC).
- Calculate Conversion Rate.
- Calculate Return on Investment (ROI).
- Analyze campaign profit and loss.
- Track remaining budget.
- Display campaign KPI dashboard.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### AI and Machine Learning
- Google Gemini API
- K-Means Clustering
- Tesseract.js OCR

## 📂 Project Structure

```text
universal-ai-marketing/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── datasets/
│
├── documentation/
│
└── README.md
```

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Step 3: Backend Setup

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

### Step 4: API Configuration

Create a `.env` file inside the backend folder.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

**Important:** Never upload or share your actual API key publicly.

## 🌐 Application URLs

- Frontend: `http://localhost:5173`
- Backend: `https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com`
- API Documentation: `https://universal-ai-marketing-1.onrender.comuniversal-ai-marketing-1.onrender.com/docs`

## 🎯 Project Objectives

- Simplify digital marketing activities.
- Improve content creation using AI.
- Automate advertisement text extraction.
- Understand customer behaviour through machine learning.
- Measure and improve campaign performance.
- Support multilingual marketing.

## 🔮 Future Enhancements

- Advanced campaign comparison.
- AI-powered campaign recommendations.
- Automated marketing reports.
- Social media platform integration.
- Advanced data visualization.

## 👩‍💻 Author

**Priyanka Gandhi**

- GitHub: [Priyanka Gandhi](https://github.com/PriyankaGandhi24116)
- LinkedIn: [Priyanka Gandhi](https://www.linkedin.com/in/priyanka-gandhi-b951b2436/)

## 📄 License

This project is intended for educational and development purposes.
