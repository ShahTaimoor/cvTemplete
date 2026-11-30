# ResumeForge — MERN CV/Resume Builder

Free full-stack resume builder with JWT auth, 12+ templates, live preview, Puppeteer PDF export, and ATS checker.

## Features

- **Auth**: Register, login, JWT sessions
- **Resumes**: Multiple CVs per user, dynamic sections (personal, education, experience, skills, projects, certifications)
- **Free**: every template and feature is open to every signed-in user; there are no plans or payments
- **Templates**: professional and country-specific CV templates
- **Live preview** while editing with theme CSS variables
- **Auto-save** every 2 seconds
- **Drag & drop** section ordering
- **PDF & PNG export** via html2canvas + jsPDF (client-side, matches live preview)
- **DOCX & PNG export**, resume **duplicate** & **named versions**
- **Cover letter builder** with sample content
- **Template gallery** filters, search, sample preview
- **Mobile builder** Edit / Preview tabs
- **Security**: Helmet, rate limits, mongo sanitize, optional Sentry
- **Cloudinary** optional for profile photos
- **Share link**
- **ATS checker**

## Tech Stack

| Layer | Stack |
|-------|--------|
| Frontend | React, Redux Toolkit, Tailwind CSS v4, React Hook Form, Framer Motion, @dnd-kit |
| Backend | Node.js, Express, MongoDB, JWT, Puppeteer, Cloudinary, Multer |

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB running locally or Atlas URI

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env — set JWT_SECRET and MONGODB_URI
npm install
npm run seed
npm run dev
```

Server: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: `http://localhost:5173` (proxies `/api` to backend)

## Environment

**backend/.env**

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/cvbuilder
JWT_SECRET=change_me
CLIENT_URL=http://localhost:5173
```

**frontend** — API proxied via Vite; optional `VITE_API_URL=http://localhost:5000/api`

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Sign up |
| POST | `/api/auth/login` | Login |
| GET | `/api/templates` | List templates |
| GET/POST | `/api/resumes` | CRUD resumes |
| PUT | `/api/resumes/:id` | Update + auto-save fields |
| POST | `/api/resumes/:id/pdf` | Download PDF |
| POST | `/api/resumes/:id/ats-check` | ATS analysis |
| GET | `/api/public/share/:token` | Public shared resume |

## Project Structure

```
CvTemplete/
├── backend/src/
│   ├── models/       User, Resume, Template
│   ├── routes/       auth, resumes, templates, cover letters
│   ├── services/     PDF, HTML, ATS, Cloudinary
│   └── scripts/      seedTemplates.js
└── frontend/src/
    ├── components/   builder, resume preview, templates
    ├── pages/        landing, dashboard, builder
    └── store/        Redux slices
```

## License

MIT

## Tests

```
cd backend && npm test
cd frontend && npm test
```

## Upgrade notes (private files)

1. Behind a reverse proxy, set `TRUST_PROXY` (usually `1`) in the backend environment.
2. Run `npm run migrate-private-files` in `backend/` once to move older local thumbnails and receipts out of `uploads/`.
3. Keep `backend/private-uploads/` on persistent storage, like `uploads/`.
4. Files already on Cloudinary keep their old public URLs; new ones are uploaded as `authenticated`.
