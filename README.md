# LUMINA Learning Engine

LUMINA is a premium educational platform featuring geometric-minimalist aesthetics, MCQ-gated learning progression, and a streak tracking system. Built with React, Vite, Tailwind CSS, Framer Motion, and a monolithic FastAPI backend.

## Local Development

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux
pip install -r requirements.txt
uvicorn main:app --reload --port 8080
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Deploy to Google Cloud Run

This project includes a multi-stage `Dockerfile` that builds the React frontend and serves it alongside the FastAPI backend from a single container on port 8080.

### Prerequisites
- [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) installed and authenticated (`gcloud auth login`)
- A GCP project with billing enabled
- Cloud Build and Cloud Run APIs enabled:
  ```bash
  gcloud services enable cloudbuild.googleapis.com run.googleapis.com
  ```

### Step 1: Set your Project ID
```bash
gcloud config set project YOUR_PROJECT_ID
```

### Step 2: Build & Submit the Container Image
From the `lumina/` root directory (where the `Dockerfile` is):
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/lumina
```
> This uploads your code to Google Cloud Build, runs the multi-stage Docker build remotely, and pushes the image to Google Container Registry.

### Step 3: Deploy to Cloud Run
```bash
gcloud run deploy lumina \
  --image gcr.io/YOUR_PROJECT_ID/lumina \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 3
```

### Step 4: Access your app
Cloud Run will output a URL like:
```
https://lumina-xxxxxxxxxx-uc.a.run.app
```
Visit that URL — your production LUMINA instance is live!

---

## Architecture

```
lumina/
├── Dockerfile              # Multi-stage build (Node + Python)
├── .dockerignore
├── backend/
│   ├── main.py             # FastAPI app (API + static file server)
│   └── requirements.txt    # Python dependencies
└── frontend/
    ├── package.json         # Node dependencies
    ├── src/
    │   ├── App.tsx          # Root component with view routing
    │   ├── context/         # ProgressContext (global state)
    │   ├── components/
    │   │   ├── home/        # Hero (HeroGeometric)
    │   │   ├── layout/      # Header (persistent nav)
    │   │   ├── mentor/      # MentorChat (Brutal Mode)
    │   │   ├── roadmap/     # Timeline, PathSelection, TimelineView
    │   │   └── ui/          # HeroGeometric, MotionCheckbox, GitHubCalendar, QuizModal
    │   ├── constants/       # Mentor response strings
    │   └── lib/             # API client
    └── tailwind.config.js
```
