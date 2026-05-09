# Booking System with AI Assistant

A full-stack salon booking platform built with **React + Vite** (frontend) and **Node.js + Express + Prisma** (backend), featuring an AI-powered booking assistant powered by Ollama (local LLM) or OpenAI.

---

## 🎬 Demo Video

> ▶️ [Watch the full demo video](./public/Demo/DemoVideo.mp4)

---

## 📸 Screenshots

### Home
![Home Page](./public/Demo/Home.jpeg)

### Services
![Services Page](./public/Demo/Services.jpeg)

### Book an Appointment
![Booking Page](./public/Demo/Booking.jpeg)

### Dashboard
![Dashboard Page](./public/Demo/Dashboard.jpeg)

### AI Chat – Home
![Chat Home](./public/Demo/ChatHome.jpeg)

### AI Chat – Conversation
![Chatbot](./public/Demo/Chatbot.jpeg)

---

## 🗂 Project Structure

```
Booking-System-with-AI/
├── src/                        # React frontend
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PageHero.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── RatingStars.jsx
│   │   ├── ChatWidget.jsx      # Floating AI chat widget
│   │   ├── ChatSidebar.jsx
│   │   ├── ChatComposer.jsx
│   │   └── ChatMessage.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx      # Shared layout with Navbar + Footer + ChatWidget
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Services.jsx
│   │   ├── Booking.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ChatHome.jsx
│   │   ├── ChatConversation.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   ├── api.js              # Axios API client
│   │   ├── aiService.js        # AI provider routing (Ollama / OpenAI / mock)
│   │   └── chatStorage.js      # sessionStorage-based chat history
│   ├── data/
│   │   └── mockData.js         # Form dropdowns & filter constants
│   └── index.css               # Global styles & CSS variables
│
├── backend/                    # Express + Prisma API
│   ├── prisma/
│   │   ├── schema.prisma       # DB schema (Category, Service, Booking, BlogPost)
│   │   ├── seed.js             # Seed script
│   │   └── migrations/
│   └── src/
│       ├── modules/
│       │   ├── services/       # Service CRUD + slot availability
│       │   ├── categories/     # Category CRUD
│       │   ├── bookings/       # Booking CRUD + status update
│       │   ├── blogs/          # Blog CRUD
│       │   └── ai/             # Ollama proxy endpoint
│       ├── middleware/         # errorHandler, notFound
│       ├── utils/              # asyncHandler, pagination, validate
│       ├── db/prisma.js        # Prisma client singleton
│       ├── routes/index.js     # Root API router
│       └── server.js           # Entry point
│
├── public/
│   └── Demo/                   # Demo screenshots & video
├── .env.example                # Frontend env template
└── backend/.env.example        # Backend env template
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router v7, Tailwind CSS v4 |
| State / Data | Axios (API), sessionStorage (chat history) |
| Backend | Node.js, Express, Prisma ORM |
| Database | PostgreSQL |
| AI | Ollama (local LLM) · OpenAI GPT-4o-mini · Mock fallback |
| Validation | Zod |

---

## 🚀 Setup

### Prerequisites
- Node.js 18+
- PostgreSQL running locally
- (Optional) [Ollama](https://ollama.com) installed with a model pulled (`qwen2.5:3b` or similar)

---

### 1. Backend

```bash
cd backend
npm install
```

Copy and fill in environment variables:

```bash
cp .env.example .env
```

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/booking_ai?schema=public"
PORT=4000
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=qwen2.5:3b
```

Run migrations and seed the database:

```bash
npm run prisma:migrate
npm run seed
```

Start the server:

```bash
npm run dev
```

Backend runs at `http://localhost:4000`

---

### 2. Frontend

```bash
# in project root
npm install
```

Copy and fill in environment variables:

```bash
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:4000/api
VITE_AI_PROVIDER=ollama
```

Start the dev server:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/services` | List services (search, filter, paginate) |
| GET | `/api/services/top` | Top 4 rated services |
| GET | `/api/services/:id` | Single service |
| GET | `/api/services/:id/slots` | Available time slots |
| GET | `/api/categories` | All categories |
| GET | `/api/bookings` | List bookings (filter by status) |
| POST | `/api/bookings` | Create booking |
| PATCH | `/api/bookings/:id/status` | Update booking status |
| GET | `/api/blogs` | List blog posts |
| POST | `/api/ai/chat` | AI chat (proxies to Ollama) |
| GET | `/api/health` | Health check |

---

## 🤖 AI Integration

The AI assistant works through a provider cascade in `src/services/aiService.js`:

1. **Ollama** (default) → calls `/api/ai/chat` backend proxy → Ollama local LLM
2. **OpenAI** (optional) → direct call to OpenAI Chat Completions API
3. **Mock fallback** → deterministic keyword-based responses (no external dependency)

Switch providers via `VITE_AI_PROVIDER` in `.env`.

---

## 📄 License

MIT
