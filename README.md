# AI Resume Analyzer

A full-stack web application that analyzes resumes and provides practical, structured feedback for job seekers.

Upload a resume in **PDF**, **DOCX**, or **TXT** format, optionally add a job description, and receive:

- ATS-style score and section scores
- Resume-to-job match insights
- Detected strengths and missing skills
- Improvement suggestions grounded in the submitted resume
- Actionable feedback to improve resume quality

> This project uses a local AI model through Ollama, so no paid OpenAI API key is required.

![AI Resume Analyzer preview](docs/demo.gif)

---

## Features

- Upload PDF, DOCX, and TXT resume files
- Extract resume text securely in memory
- Optional job-description matching
- AI-generated ATS-style analysis
- Resume strengths, weaknesses, and recommendations
- File validation and request rate limiting
- Local AI processing with Ollama
- Responsive React interface

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| AI Provider | Ollama |
| AI Model | `qwen2.5:7b` by default |
| Resume Parsing | `pdf-parse`, `mammoth` |
| Validation | Zod |
| Testing | Vitest, Supertest, Testing Library |

---

## Project Structure

```text
ai-resume-analyzer/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Landing, Analyze, and Results pages
│   │   ├── hooks/               # Shared React hooks and state
│   │   ├── services/            # Backend API client
│   │   ├── types/               # TypeScript types
│   │   └── utils/               # Utility functions
│   └── package.json
│
├── server/                     # Express backend
│   ├── src/
│   │   ├── controllers/         # Request handlers
│   │   ├── middleware/          # Upload validation and error handling
│   │   ├── routes/              # API routes
│   │   ├── services/            # Resume parsing and AI integration
│   │   ├── utils/               # Prompts and Zod schemas
│   │   └── server.ts            # Backend entry point
│   └── package.json
│
├── package.json                # Root scripts
├── .gitignore
└── README.md
```

---

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) version 18 or newer
- [Ollama](https://ollama.com/)
- Git (optional, for version control)

Verify Node.js is installed:

```bash
node -v
npm -v
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
cd ai-resume-analyzer
```

Install all project dependencies:

```bash
npm install
npm run install:all
```

---

## Ollama Setup

This project uses Ollama to run the AI model locally.

Download the default model:

```bash
ollama pull qwen2.5:7b
```

Confirm that Ollama and the model are available:

```bash
ollama list
```

> `qwen2.5:7b` is the default model. You can choose another installed Ollama model by changing `OLLAMA_MODEL` in `server/.env`.

---

## Environment Variables

Create a file named `.env` inside the `server` folder.

```bash
cd server
copy .env.example .env
```

Add the following configuration to `server/.env`:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
OLLAMA_BASE_URL=http://127.0.0.1:11434/v1
OLLAMA_MODEL=qwen2.5:7b
```

| Variable | Required | Default | Description |
|---|---:|---|---|
| `PORT` | No | `5000` | Express backend port |
| `CLIENT_ORIGIN` | No | `http://localhost:5173` | Allowed frontend URL for CORS |
| `OLLAMA_BASE_URL` | No | `http://127.0.0.1:11434/v1` | Local Ollama API URL |
| `OLLAMA_MODEL` | No | `qwen2.5:7b` | Name of the installed Ollama model |

Never commit `.env` files to GitHub.

---

## Run Locally

From the project root:

```bash
npm run dev
```

This starts both services:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000
```

Open the frontend in your browser:

```text
http://localhost:5173
```

---

## API Reference

### Health Check

```http
GET /api/health
```

Response:

```json
{
  "status": "ok"
}
```

### Analyze Resume

```http
POST /api/analyze
```

Uses `multipart/form-data`.

| Field | Type | Required | Description |
|---|---|---:|---|
| `resume` | File | Yes | PDF, DOCX, or TXT resume file |
| `jobDescription` | Text | No | Target job description |

The API returns structured analysis data including ATS-style score, strengths, weaknesses, skill gaps, and recommendations.

---

## Testing

Run all tests:

```bash
npm run test
```

Run backend tests only:

```bash
cd server
npm run test
```

Run frontend tests only:

```bash
cd client
npm run test
```

---

## Build for Production

Create production builds:

```bash
npm run build
```

Backend output:

```text
server/dist
```

Frontend output:

```text
client/dist
```

---

## Privacy

- Uploaded resumes are processed in memory only.
- Resume files are not saved to a database.
- Resume text is not logged by the backend.
- AI analysis is processed locally through Ollama.
- No API key is exposed to the frontend.

---

## Troubleshooting

### Ollama model not found

Download the model:

```bash
ollama pull qwen2.5:7b
```

### Couldn't reach the analysis server

Ensure both frontend and backend are running:

```bash
npm run dev
```

Confirm that the backend displays:

```text
AI Resume Analyzer API listening on http://localhost:5000
```

### Port 5173 or 5000 is already in use

Stop the existing Node process, then run:

```bash
npm run dev
```

### The AI response could not be parsed

Try the analysis again. Local models can occasionally return malformed JSON. Using a stronger Ollama model may improve results.

### Scanned PDF cannot be read

Scanned PDFs may not contain selectable text. Try uploading a DOCX, TXT, or text-based PDF version of the resume.

---

## Disclaimer

ATS scores and recommendations are AI-generated estimates based on resume content, structure, keywords, and general hiring practices. They are not official scores from commercial applicant tracking systems such as Workday, Greenhouse, or Taleo.

---

## Demo

[Watch the project demo video](./docs/ATS.mp4)
---

## License

This project is intended for educational and portfolio purposes.