<div align="center">

<img src="https://img.shields.io/badge/AI%20Powered-Gemini%202.5-blue?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI"/>
<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
<img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
<img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
<img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="MIT License"/>

<br/>
<br/>

<h1>🤖 AI-Powered Interview Prep App</h1>

<p align="center">
  <strong>Ace your next technical interview with the power of Google Gemini AI</strong><br/>
  Generate personalized Q&A sessions, dive deep into concepts, and track your preparation — all in one place.
</p>

<br/>

<a href="https://github.com/NguyxnDwcTai/AI-Powered-Interview-Prep-App">
  <img src="https://img.shields.io/badge/⭐_Star_this_Repo-FFD700?style=for-the-badge" alt="Star this repo"/>
</a>
&nbsp;
<a href="https://github.com/NguyxnDwcTai/AI-Powered-Interview-Prep-App/issues">
  <img src="https://img.shields.io/badge/🐛_Report_Bug-FF4444?style=for-the-badge" alt="Report Bug"/>
</a>
&nbsp;
<a href="https://github.com/NguyxnDwcTai/AI-Powered-Interview-Prep-App/issues">
  <img src="https://img.shields.io/badge/✨_Request_Feature-00C48C?style=for-the-badge" alt="Request Feature"/>
</a>

</div>

---

## 📋 Table of Contents

- [✨ Overview](#-overview)
- [🎯 Key Features](#-key-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [⚙️ Environment Variables](#️-environment-variables)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [📡 API Endpoints](#-api-endpoints)
- [🔐 Authentication Flow](#-authentication-flow)
- [🤖 AI Integration](#-ai-integration)
- [🗃️ Database Schema](#️-database-schema)
- [🚢 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## ✨ Overview

**AI-Powered Interview Prep App** is a full-stack web application that leverages the cutting-edge **Google Gemini 2.5 Flash AI** model to help developers prepare for technical interviews smarter and faster.

The platform allows users to create customized interview sessions based on their **target role**, **experience level**, and **specific topics** — then instantly generates relevant Q&A pairs. Users can also request an in-depth AI-powered explanation for any concept at a click of a button.

> 🎯 **No more generic interview prep** — every session is tailored specifically to you.

---

## 🎯 Key Features

| Feature | Description |
|---|---|
| 🤖 **AI Question Generation** | Generates role-specific interview questions and model answers using Google Gemini AI |
| 📚 **Concept Deep-Dive** | Click "Learn More" on any question to get a full AI-powered concept breakdown |
| 🗂️ **Session Management** | Create, organize, and delete multiple interview prep sessions |
| 📌 **Pin Questions** | Bookmark important Q&As to review later |
| ➕ **Load More Q&A** | Dynamically add more questions to an existing session |
| 🔐 **Secure Auth** | JWT-based authentication with password hashing (bcryptjs) |
| 💾 **Persistent Storage** | All sessions and questions saved to MongoDB |
| 📱 **Responsive Design** | Fully responsive UI built with TailwindCSS |
| ✨ **Smooth Animations** | Polished UX with Framer Motion transitions |

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────────────────┐
│                         CLIENT                              │
│              React 19 + Vite + TailwindCSS                  │
│                                                             │
│   Landing Page ──► Auth (Login/Signup)                      │
│        │                    │                               │
│        ▼                    ▼                               │
│   Dashboard (Sessions) ──► Interview Prep Page              │
│                                    │                        │
│                              Q&A Cards + AI Drawer          │
└──────────────────────────┬─────────────────────────────────┘
                           │  HTTP (Axios + JWT)
                           ▼
┌────────────────────────────────────────────────────────────┐
│                         SERVER                              │
│              Node.js + Express.js (REST API)                │
│                                                             │
│   /api/auth  ──────► Auth Controller                        │
│   /api/sessions ───► Session Controller                     │
│   /api/questions ──► Question Controller                    │
│   /api/ai ─────────► AI Controller                          │
│                            │                                │
│                     Google Gemini AI                        │
│                     (gemini-2.5-flash-lite)                  │
└──────────────────────────┬─────────────────────────────────┘
                           │  Mongoose ODM
                           ▼
                ┌─────────────────────┐
                │       MongoDB        │
                │  Users / Sessions /  │
                │      Questions       │
                └─────────────────────┘
```

---

## 🛠️ Tech Stack

### 🖥️ Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI Component Library |
| **Vite** | 8.x | Build Tool & Dev Server |
| **TailwindCSS** | 4.x | Utility-first CSS Framework |
| **React Router DOM** | 7.x | Client-side Routing |
| **Framer Motion** | 12.x | Animations & Transitions |
| **Axios** | 1.x | HTTP Client |
| **React Hot Toast** | 2.x | Toast Notifications |
| **React Markdown** | 10.x | Render AI Markdown Responses |
| **React Syntax Highlighter** | 16.x | Code Block Highlighting |
| **React Icons** | 5.x | Icon Library |
| **Moment.js** | 2.x | Date Formatting |

### ⚙️ Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | LTS | JavaScript Runtime |
| **Express.js** | 5.x | Web Framework |
| **MongoDB** | — | NoSQL Database |
| **Mongoose** | 9.x | MongoDB ODM |
| **@google/genai** | 2.x | Google Gemini AI SDK |
| **JSON Web Token** | 9.x | Authentication Tokens |
| **bcryptjs** | 3.x | Password Hashing |
| **Multer** | 2.x | File Upload Handling |
| **CORS** | 2.x | Cross-Origin Resource Sharing |
| **dotenv** | 17.x | Environment Variable Management |
| **Nodemon** | 3.x | Development Auto-restart |

---

## 📁 Project Structure

```
AI-Powered-Interview-Prep-App/
│
├── 📂 backend/                          # Express.js REST API
│   ├── 📂 config/
│   │   └── db.js                        # MongoDB connection setup
│   ├── 📂 controllers/
│   │   ├── aiController.js              # Google Gemini AI logic
│   │   ├── authController.js            # Register & Login handlers
│   │   ├── questionController.js        # Question CRUD + pin toggle
│   │   └── sessionController.js         # Session CRUD operations
│   ├── 📂 middlewares/
│   │   └── authMiddleware.js            # JWT protect middleware
│   ├── 📂 models/
│   │   ├── User.js                      # User schema
│   │   ├── Session.js                   # Interview session schema
│   │   └── Question.js                  # Q&A schema
│   ├── 📂 routes/
│   │   ├── authRoutes.js                # /api/auth routes
│   │   ├── sessionRoutes.js             # /api/sessions routes
│   │   └── questionRoutes.js            # /api/questions routes
│   ├── 📂 utils/
│   │   └── prompts.js                   # Gemini AI prompt templates
│   ├── 📂 uploads/                      # Static file storage
│   ├── server.js                        # App entry point
│   ├── package.json
│   └── .env                             # 🔒 (not committed)
│
└── 📂 frontend/
    └── 📂 interview-prep-ai/            # React + Vite App
        ├── 📂 public/
        ├── 📂 src/
        │   ├── 📂 assets/               # Images & static assets
        │   ├── 📂 components/
        │   │   ├── 📂 Cards/
        │   │   │   ├── QuestionCard.jsx # Expandable Q&A card
        │   │   │   ├── SummaryCard.jsx  # Session overview card
        │   │   │   └── ProfileInfoCard.jsx
        │   │   ├── 📂 Inputs/           # Reusable input components
        │   │   ├── 📂 Loader/
        │   │   │   ├── SkeletonLoader.jsx
        │   │   │   └── SpinnerLoader.jsx
        │   │   ├── 📂 layouts/
        │   │   │   └── DashboardLayout.jsx
        │   │   ├── Drawer.jsx           # Side drawer for AI explanations
        │   │   ├── Modal.jsx            # Reusable modal component
        │   │   └── DeleteAlertContent.jsx
        │   ├── 📂 Context/
        │   │   └── userContext.jsx      # Global auth user context
        │   ├── 📂 Pages/
        │   │   ├── LandingPage.jsx      # Marketing landing page
        │   │   ├── 📂 Auth/
        │   │   │   ├── Login.jsx
        │   │   │   └── SignUp.jsx
        │   │   ├── 📂 Home/
        │   │   │   ├── Dashboard.jsx    # Sessions overview
        │   │   │   └── CreateSessionForm.jsx
        │   │   └── 📂 InterviewPrep/
        │   │       ├── InterviewPrep.jsx # Main Q&A page
        │   │       └── 📂 components/
        │   │           ├── RoleInfoHeader.jsx
        │   │           └── AIResponsePreview.jsx
        │   ├── 📂 utils/
        │   │   ├── axiosInstance.js     # Axios with JWT interceptor
        │   │   ├── apiPath.js           # Centralized API URL constants
        │   │   └── data.js              # Static app data
        │   ├── App.jsx                  # Route definitions
        │   ├── main.jsx                 # React DOM entry
        │   └── index.css               # Global styles
        ├── index.html
        ├── vite.config.js
        └── package.json
```

---

## ⚙️ Environment Variables

### Backend `.env`
Create a `.env` file inside the `/backend` directory:

```env
# Server
PORT=5000

# MongoDB
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here
```

> 🔑 **Get your Gemini API Key** → [Google AI Studio](https://aistudio.google.com/app/apikey)
> 
> 🍃 **Get your MongoDB URI** → [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** `>= 18.x` — [Download](https://nodejs.org/)
- **npm** `>= 9.x` (comes with Node.js)
- **MongoDB Atlas** account (free tier works fine)
- **Google Gemini API Key** (free tier available)

---

### Backend Setup

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Create and configure environment file
cp .env.example .env
# → Fill in your MONGO_URI, JWT_SECRET, and GEMINI_API_KEY

# 4. Start development server
npm run dev
# Server starts at: http://localhost:5000
```

---

### Frontend Setup

```bash
# 1. Navigate to frontend directory
cd frontend/interview-prep-ai

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# App starts at: http://localhost:5173
```

> ⚡ **Make sure the backend server is running** before starting the frontend to avoid API connection errors.

---

## 📡 API Endpoints

### 🔐 Authentication — `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Login & receive JWT token |
| `GET` | `/api/auth/profile` | Protected | Get logged-in user profile |

### 🗂️ Sessions — `/api/sessions`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/sessions` | Protected | Get all sessions for user |
| `GET` | `/api/sessions/:id` | Protected | Get single session with questions |
| `POST` | `/api/sessions/create` | Protected | Create a new session |
| `DELETE` | `/api/sessions/:id` | Protected | Delete a session |

### ❓ Questions — `/api/questions`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/questions/add` | Protected | Add questions to a session |
| `POST` | `/api/questions/:id/pin` | Protected | Toggle pin status on a question |

### 🤖 AI — `/api/ai`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/ai/generate-questions` | Protected | Generate Q&A pairs via Gemini AI |
| `POST` | `/api/ai/generate-explanation` | Protected | Get deep concept explanation via AI |

---

## 🔐 Authentication Flow

```
User Registers / Logs In
         │
         ▼
  Server validates credentials
  → Password checked with bcryptjs
         │
         ▼
  JWT Token generated (expires in set duration)
         │
         ▼
  Token stored in localStorage (client)
         │
         ▼
  All protected API calls include:
  Authorization: Bearer <token>
         │
         ▼
  authMiddleware.js validates token
  → Attaches req.user to request object
```

---

## 🤖 AI Integration

The app uses **Google Gemini 2.5 Flash Lite** model via the official `@google/genai` SDK.

### Question Generation Prompt
When a user creates a session, the system sends a structured prompt including:
- **Role** (e.g., "Senior React Developer")  
- **Experience Level** (e.g., "3 years")  
- **Topics to Focus** (e.g., "Hooks, Performance, Testing")  
- **Number of Questions** (e.g., 10)

The AI returns a clean JSON array of `{ question, answer }` pairs.

### Concept Explanation Prompt
When a user clicks "Learn More" on any question, the AI generates:
- A **title** for the concept
- A detailed **explanation** in Markdown format (with code examples, bullet points, etc.)

The response is rendered beautifully using `react-markdown` with `remark-gfm` and `react-syntax-highlighter`.

---

## 🗃️ Database Schema

### User
```js
{
  name:     String (required),
  email:    String (required, unique),
  password: String (required, hashed),
  profileImageUrl: String,
  timestamps: true
}
```

### Session
```js
{
  user:          ObjectId → User (ref),
  role:          String (required),
  experience:    String (required),
  topicsToFocus: String (required),
  description:   String,
  questions:     [ObjectId → Question (ref)],
  timestamps:    true
}
```

### Question
```js
{
  session:  ObjectId → Session (ref),
  question: String (required),
  answer:   String (required),
  isPinned: Boolean (default: false),
  timestamps: true
}
```

---

## 🚢 Deployment

### Frontend — Vercel (Recommended)

1. Push code to GitHub
2. Import repository at [vercel.com](https://vercel.com)
3. Set **Root Directory** → `frontend/interview-prep-ai`
4. Set **Build Command** → `npm run build`
5. Set **Output Directory** → `dist`
6. Add environment variable: `VITE_API_BASE_URL=https://your-backend-url.onrender.com`

### Backend — Render (Recommended)

1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your GitHub repository
3. Set **Root Directory** → `backend`
4. Set **Start Command** → `node server.js`
5. Add all environment variables (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `PORT`)
6. **MongoDB Atlas**: Whitelist `0.0.0.0/0` in Network Access

> ⚠️ **Important**: After deployment, update your `axiosInstance.js` base URL to point to the live backend URL.

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. **Fork** the Project
2. **Create** your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your Changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the Branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

---

## 📜 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

**Made with ❤️ and powered by Google Gemini AI**

<br/>

<a href="https://github.com/NguyxnDwcTai/AI-Powered-Interview-Prep-App">
  <img src="https://img.shields.io/github/stars/NguyxnDwcTai/AI-Powered-Interview-Prep-App?style=social" alt="Stars"/>
</a>
&nbsp;
<a href="https://github.com/NguyxnDwcTai/AI-Powered-Interview-Prep-App/fork">
  <img src="https://img.shields.io/github/forks/NguyxnDwcTai/AI-Powered-Interview-Prep-App?style=social" alt="Forks"/>
</a>

</div>
