# Autonomous Multi-Agent AI Research Studio

[![Python](https://img.shields.io/badge/Python-3.10+-blue?style=for-the-badge&logo=python&logoColor=white)](#)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100.0+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](#)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)

An intelligent full-stack web application that orchestrates multiple AI agents to conduct deep web research, collect relevant sources, synthesize reports, and critique its own output.

Built with FastAPI, LangChain, React, Vite, and Tailwind CSS, this project acts like a small AI research team that turns a topic prompt into a structured report with follow-up evaluation.

Frontend live URL: [https://multi-agent-reasearch-assistent-frontend.onrender.com](https://multi-agent-reasearch-assistent-frontend.onrender.com)

Backend live URL: [https://multi-agent-reasearch-assistent.onrender.com](https://multi-agent-reasearch-assistent.onrender.com)

GitHub repository: [https://github.com/ashishjaiswar21/Multi_Agent_Reasearch_Assistent](https://github.com/ashishjaiswar21/Multi_Agent_Reasearch_Assistent)

## Application Preview

### Studio Dashboard
![Landing Page](assets/Screenshot%20(22645).png)

### Research Pipeline In Progress
![Processing State](assets/Screenshot%20(22646).png)

### Final Report And Critique
![Final Results View](assets/Screenshot%20(22648).png)

## Key Features

### Search Agent
- Uses Tavily Search API
- Finds recent and relevant web sources
- Collects research links for downstream processing

### Reader Agent
- Scrapes article content with BeautifulSoup
- Extracts usable text from source pages
- Reduces noisy page markup before synthesis

### Writer Chain
- Combines gathered material into a structured report
- Produces readable research summaries in Markdown

### Critic Chain
- Reviews the generated report
- Scores quality and suggests improvements

### Async Workflow
- Research draft can be generated first
- Critique runs as a second step for a smoother UX

### PDF Export
- Lets users download the generated report
- Uses `html2pdf.js` on the frontend

## Technology Stack

### Backend
- Python 3.10+
- FastAPI
- Uvicorn
- LangChain
- LangGraph
- Tavily API
- BeautifulSoup4

### LLM Support
- Google Gemini
- Mistral AI

### Frontend
- React 19
- Vite
- Tailwind CSS 4
- Axios
- React Markdown
- html2pdf.js

## Project Structure

```text
Multi_Agent_Reasearch_Assistent/
|-- assets/
|-- backend/
|   |-- app/
|   |   |-- api/
|   |   |   |-- routes.py
|   |   |   `-- schemas.py
|   |   |-- agents/
|   |   |   `-- research.py
|   |   |-- services/
|   |   |   `-- pipeline.py
|   |   |-- utils/
|   |   |   `-- tools.py
|   |   `-- main.py
|   |-- .env
|   `-- requirements.txt
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- index.html
|   `-- package.json
|-- .gitignore
`-- README.md
```

## Installation And Setup

### 1. Clone The Repository

```bash
git clone https://github.com/ashishjaiswar21/Multi_Agent_Reasearch_Assistent
cd Multi_Agent_Reasearch_Assistent
```

### 2. Create And Activate A Virtual Environment

#### Windows

```bash
python -m venv .venv
.venv\Scripts\activate
```

#### macOS/Linux

```bash
python -m venv .venv
source .venv/bin/activate
```

### 3. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 4. Configure Backend Environment Variables

Create `backend/.env` from `backend/.env.example` with one of the following setups.

#### Mistral

```env
TAVILY_API_KEY=your_tavily_api_key
MISTRAL_API_KEY=your_mistral_api_key
```

#### Gemini

```env
TAVILY_API_KEY=your_tavily_api_key
GOOGLE_API_KEY=your_google_api_key
```

### 5. Install Frontend Dependencies

Open a second terminal and run:

```bash
cd frontend
npm install
```

### 6. Configure Frontend Environment Variables

Create `frontend/.env` from `frontend/.env.example` if you want to point the React app to a different backend URL.

```env
VITE_API_BASE_URL=https://multi-agent-reasearch-assistent.onrender.com
```

## Run The Application

You will usually run the backend and frontend separately during development.

### Start The Backend

From the `backend/` folder:

```bash
python -m app.main
```

Or:

```bash
uvicorn app.main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

Swagger docs:

```text
http://127.0.0.1:8000/docs
```

### Start The Frontend

From the `frontend/` folder:

```bash
npm run dev
```

Frontend app:

```text
http://127.0.0.1:5173
```

## How It Works

1. The user enters a research topic.
2. The search agent collects relevant web sources.
3. The reader agent extracts content from those sources.
4. The writer chain generates a structured report.
5. The critic chain reviews the report and suggests improvements.
6. The user can download the output as a PDF.

## Deployment Notes

The repository is split into separate backend and frontend apps, so deployment should reflect that structure.

### Backend Deployment

Build command:

```bash
pip install -r backend/requirements.txt
```

Start command:

```bash
cd backend && uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

### Frontend Deployment

Build command:

```bash
cd frontend && npm install && npm run build
```

Deploy the generated frontend build output using the platform that fits your setup.

### Current Render URLs

- Frontend: `https://multi-agent-reasearch-assistent-frontend.onrender.com`
- Backend API: `https://multi-agent-reasearch-assistent.onrender.com`

## Future Improvements

- Add persistent research history
- Introduce authentication and user accounts
- Support citations and source traceability
- Add real-time streaming responses
- Expand multi-LLM routing
- Add vector storage or RAG support

## Security Notes

- API keys stay on the backend
- Environment variables are isolated from the frontend
- FastAPI endpoints handle LLM calls server-side

## Author

Ashish Kumar (Ashish Jaiswar)

GitHub: https://github.com/ashishjaiswar21

LinkedIn: https://www.linkedin.com/in/ashishjaiswar21/

## License

This project is licensed under the MIT License.
