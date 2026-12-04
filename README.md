<p align="center">
  <img src="docs/banner.svg" alt="FarMe - your personalized digital farm" width="100%">
</p>

<p align="center">
  <a href="https://farme-simulation.netlify.app"><img src="docs/live-demo.svg" width="560" alt="Visit FarMe live at farme-simulation.netlify.app"></a>
</p>

<p align="center">
  <i>A final project for <b>IT 314 · Web Systems and Technologies</b><br>Batangas State University, The National Engineering University</i>
</p>

<div align="center">

[![Live](https://img.shields.io/badge/🟢_LIVE-farme--simulation.netlify.app-34452b?style=for-the-badge)](https://farme-simulation.netlify.app)

![React](https://img.shields.io/badge/React_19-34452b?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-526b3d?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_4-81945c?style=for-the-badge&logo=tailwindcss&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-34452b?style=for-the-badge&logo=fastapi&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy_ORM-526b3d?style=for-the-badge&logo=sqlalchemy&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Supabase_Postgres-526b3d?style=for-the-badge&logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_AI-81945c?style=for-the-badge&logo=googlegemini&logoColor=white)

![Netlify](https://img.shields.io/badge/Frontend-Netlify-c4866d?style=flat-square&logo=netlify&logoColor=white)
![Render](https://img.shields.io/badge/Backend-Render-c4866d?style=flat-square&logo=render&logoColor=white)
![Gmail API](https://img.shields.io/badge/Email-Gmail_API_(OAuth2)-c4866d?style=flat-square&logo=gmail&logoColor=white)
![Course](https://img.shields.io/badge/IT_314-Web_Systems_and_Technologies-fbbc4a?style=flat-square)
![SDG](https://img.shields.io/badge/SDG_2-Zero_Hunger-fbbc4a?style=flat-square)

<br>

**[🌱 Live Demo](https://farme-simulation.netlify.app)** &nbsp;·&nbsp; [About](#-about-farme) &nbsp;·&nbsp; [Features](#-features) &nbsp;·&nbsp; [Meet Sprout](#-meet-sprout) &nbsp;·&nbsp; [Screenshots](#-a-peek-at-the-farm) &nbsp;·&nbsp; [Run it](#-run-it-locally) &nbsp;·&nbsp; [Team](#the-farmers)

</div>

<img src="docs/divider.svg" width="100%" alt="">

# 🌾 About FarMe

> *Farm + Me.* A farm that is yours, one square at a time.

**FarMe** is a web-based **farming simulation and management platform** for aspiring gardeners, hobby growers, and anyone curious about agriculture. Create your own fields, pick crops that actually suit your soil, location and season, then water, journal, and harvest your way through a cozy, farm-inspired world.

Many beginners struggle to figure out *what* to plant, *where*, and *when*, while juggling scattered information and tracking everything by hand. FarMe puts **crop guidance, farm tracking, live weather, and an AI farming buddy** in one friendly place.

<table>
<tr>
<td width="62%">

### 🎯 What FarMe is built to do

- 🧑‍🌾 **Manage** your own digital fields and planting grids
- 🌱 **Choose** crops with guidance on soil, season and temperature
- 💧 **Track** watering, growth progress and harvests
- 📓 **Record** observations in a personal farm journal
- 🤖 **Ask** Sprout, the farming assistant, anything
- 🎨 **Enjoy** a cozy, gamified interface that is easy to learn and fun to use

</td>
<td width="38%" align="center">

<img src="docs/sprout-happy.png" width="230" alt="Sprout, the FarMe mascot">

<sub><i>Sprout says: let's grow something!</i></sub>

</td>
</tr>
</table>

> ### 🌱 Try it now
> FarMe is **live and free to explore**: **[farme-simulation.netlify.app](https://farme-simulation.netlify.app)**
> Create an account, set up your first field, plant a crop, and say hi to Sprout.

### 🌍 Why it matters

FarMe supports **Sustainable Development Goal 2: Zero Hunger** by promoting awareness of sustainable agriculture. Turning planting knowledge into a simple, visual, beginner-friendly tool helps people make better crop decisions and think more responsibly about farm resources.

<img src="docs/divider.svg" width="100%" alt="">

# ✨ Features

| | Feature | What it does |
|:---:|---|---|
| 🏡 | **Interactive Home** | An animated farm scene (barn, windmill, mailbox) that doubles as your navigation. Click a landmark to go there. |
| 🧑‍🌾 | **Fields & Planting Grid** | Create fields with a name, soil type, dimensions and map location, then plant crops square by square, or drag across the grid to plant a whole area at once. Zoom the grid in and out to fit your farm. Mix as many crops as you like. |
| 🛡️ | **Smart Planting** | Occupied squares are protected, plants have spacing rules, and you get warnings when conditions (soil, season, temperature) aren't ideal. |
| 🪴 | **Trowel Tool** | Select, move, harvest or remove plants in groups. Press Esc to back out one step at a time. |
| 📈 | **Growth Tracking** | Estimated crop progress with soil-based growth calculations, from seedling to ready-to-harvest. |
| 💧 | **Watering & Harvest Records** | Water plants with the watering can, one at a time or by dragging across an area (only plants that need water get watered). Log every watering and harvest, then review them in organized history lists. |
| 📚 | **Crop Library** | Searchable, filterable crops with growing conditions and maturity info. |
| 📓 | **Farm Journal** | Notes and observations attached to your fields, so nothing gets forgotten. |
| 🌦️ | **Live Weather & Season** | Current temperature and conditions for each field's location, plus the current season. |
| 🔔 | **Reminders** | Notification bell for watering and harvest times. Mark as read or delete. |
| 🤖 | **Sprout AI Assistant** | A chatbot that knows your farm and local weather, so answers are relevant to *your* plots. |
| 🎭 | **Avatar Studio** | Design your own farmer avatar and profile. |
| 🎵 | **Music & Sound** | Background music player and sound effects, with volume controls. |
| 🔐 | **Secure Accounts** | Register with email verification, log in, reset your password by email, update your account, or delete it. Logging out or changing your password signs out old sessions everywhere, and login and chat are rate-limited against abuse. |

<img src="docs/divider.svg" width="100%" alt="">

# 🤖 Meet Sprout

<table>
<tr>
<td width="30%" align="center">
<img src="docs/sprout-typing.png" width="200" alt="Sprout typing">
</td>
<td>

**Sprout** is FarMe's conversational farming assistant, powered by **Google Gemini**.

Unlike a generic chatbot, Sprout is given the context of **your** farm (your fields, crops and the live weather at each location) so it can give practical, relevant advice instead of textbook answers.

- 💬 Chat-style interface with saved conversation history, encrypted at rest
- ⏳ Loading indicator while Sprout thinks
- 🛟 Friendly error message if the assistant is unavailable
- 🧠 Guardrails: Sprout won't invent weather or farm data it doesn't have

</td>
</tr>
</table>

<img src="docs/divider.svg" width="100%" alt="">

# 🍅 The Crop Library

FarMe ships with **10 Philippine crops**, each with soil, season and temperature requirements that drive planting recommendations and warnings.

| | Crop | English | Type | Matures in | Soil | Season | Temp |
|:---:|---|---|---|---:|---|---|---|
| 🍅 | **Kamatis** | Tomato | Vegetable | 70 days | Loam, Sandy | Dry | 18–30 °C |
| 🍆 | **Talong** | Eggplant | Vegetable | 85 days | Loam, Silty, Clay | Wet, Dry | 22–35 °C |
| 🥒 | **Ampalaya** | Bitter gourd | Vegetable | 75 days | Loam, Sandy | Wet, Dry | 24–35 °C |
| 🫛 | **Sitaw** | String beans | Vegetable | 60 days | Loam, Sandy, Silty | Wet, Dry | 22–34 °C |
| 🥬 | **Kangkong** | Water spinach | Vegetable | 30 days | Clay, Silty, Loam | Wet | 25–35 °C |
| 🍌 | **Saging** | Banana | Fruit | 270 days | Loam, Silty, Clay | Wet, Dry | 24–35 °C |
| 🍈 | **Papaya** | Papaya | Fruit | 270 days | Loam, Sandy | Wet, Dry | 24–35 °C |
| 🍍 | **Pinya** | Pineapple | Fruit | 450 days | Sandy, Loam | Wet, Dry | 22–32 °C |
| 🍉 | **Pakwan** | Watermelon | Fruit | 80 days | Sandy, Loam | Dry | 24–34 °C |
| 🥭 | **Mangga** | Mango | Fruit | 1,095 days | Loam, Clay, Sandy | Wet, Dry | 24–35 °C |

<sub>Saging, Papaya and Mangga are "big" crops that take up more room on the planting grid.</sub>

<img src="docs/divider.svg" width="100%" alt="">

# 📸 A Peek at the Farm

<p align="center">
  <img src="docs/screenshots/home.jpg" alt="FarMe home page" width="100%">
  <br><sub><b>Home:</b> an animated farm scene that doubles as navigation</sub>
</p>

<p align="center">
  <img src="docs/screenshots/farm.jpg" alt="Farm page" width="100%">
  <br><sub><b>Farm:</b> your fields, weather, reminders and planting grid in one view, with zoom controls, a watering can and a trowel</sub>
</p>

<details>
<summary><b>🌱 Planting & fields</b></summary>
<br>
<table>
<tr>
<td align="center" width="50%"><img src="docs/screenshots/add-field.jpg" alt="Add a field" width="250"><br><sub><b>Add a field</b><br>name, size, soil type and map location</sub></td>
<td align="center" width="50%"><img src="docs/screenshots/planting.jpg" alt="Crop selection" width="100%"><br><sub><b>Pick a crop & plant</b><br>with confirmation before removing anything</sub></td>
</tr>
</table>
</details>

<details>
<summary><b>📚 Library, journal & harvests</b></summary>
<br>
<p align="center"><img src="docs/screenshots/library.jpg" alt="Library" width="100%"><br><sub><b>Library</b></sub></p>
<p align="center"><img src="docs/screenshots/journal.jpg" alt="Crop journal" width="100%"><br><sub><b>Crop journal</b></sub></p>
<p align="center"><img src="docs/screenshots/harvests.jpg" alt="Harvest history" width="100%"><br><sub><b>Harvest history</b></sub></p>
</details>

<details>
<summary><b>🤖 Sprout & ⚙️ settings</b></summary>
<br>
<p align="center"><img src="docs/screenshots/sprout.jpg" alt="Sprout assistant" width="100%"><br><sub><b>Sprout, the farming assistant</b></sub></p>
<p align="center"><img src="docs/screenshots/settings.jpg" alt="Settings" width="100%"><br><sub><b>Settings & avatar studio</b></sub></p>
</details>

<img src="docs/divider.svg" width="100%" alt="">

# 🎨 Design & Usability

FarMe's farm-inspired look is built to be easy to learn and hard to get wrong. Every page follows the same visual language, gives clear feedback, and guards against mistakes.

| Page | Design focus |
|---|---|
| 🏡 **Home** | Visual consistency and a welcoming scene that makes the system approachable |
| 🧑‍🌾 **Farm** | Clear visual hierarchy and well-organized information, plus zoom controls and Esc to back out, so everything is easy to find and hard to get stuck |
| 📐 **Plot management** | Consistent, clear controls that put the user in charge |
| 🌱 **Crop selection** | Options shown up front, error prevention, and instant feedback |
| 📚 **Library** | Fast navigation with search and filters |
| 📓 **Journal** | Flexible, personal record keeping |
| 💧 **Records** | Consistent, easy-to-scan history of watering and harvests |
| 🤖 **Sprout** | Simple chat with visible loading and error states |
| ⚙️ **Settings** | Familiar, predictable grouping of account options |

<img src="docs/divider.svg" width="100%" alt="">

# 🏗️ System Architecture

```mermaid
flowchart LR
    U([🧑‍🌾 Farmer]) --> F["⚛️ React + Vite + Tailwind<br/><i>Netlify</i>"]
    F -- "REST + HttpOnly cookie" --> B["⚡ FastAPI<br/><i>Render</i>"]
    B -- "SQLAlchemy ORM" --> D[("🐘 Supabase<br/>PostgreSQL")]
    B --> G["✨ Google Gemini<br/><i>Sprout AI</i>"]
    B --> M["📧 Gmail API<br/><i>OAuth2 verification + reset emails</i>"]
    F --> W["🌦️ Open-Meteo<br/><i>weather + geocoding</i>"]
    F --> L["🗺️ Leaflet + OpenStreetMap<br/><i>maps + reverse geocoding</i>"]
```

**FarMe as a web system**

| | Concern | How FarMe handles it |
|:---:|---|---|
| 🖥️ | **Client** | Single-page React app, routed with a Netlify SPA redirect |
| 🔌 | **Server** | Stateless FastAPI REST API |
| 💾 | **Data** | PostgreSQL on Supabase, accessed through the SQLAlchemy ORM |
| 🔐 | **Sessions** | JWT in an HttpOnly cookie, Argon2 password hashing, server-side token revocation (`token_version`) |
| 🌐 | **Integrations** | Gemini, Gmail API, Open-Meteo, OpenStreetMap |
| ☁️ | **Deployment** | Frontend on Netlify, backend on Render |

**Backend layering:** `Routers → Services → Repositories → Models → Database`

### 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS 4, lucide-react, react-markdown, DiceBear (avatars) |
| **Backend** | Python, FastAPI, Uvicorn, SQLAlchemy, Pydantic |
| **Database** | PostgreSQL on Supabase |
| **ORM** | SQLAlchemy: Python model classes (`User`, `Crop`, `Slot`, `Plant`, ...) map to tables, and the repositories query them without raw SQL |
| **Auth** | JWT in an HttpOnly cookie, password hashing via `pwdlib` (Argon2), "remember me" sessions, email verification, token revocation on logout and password change |
| **Security** | `slowapi` rate limiting, security headers + CSP, strict CORS, `cryptography` (Fernet) for chat history |
| **AI** | Google Gemini (`google-genai`) |
| **Email** | Gmail API with OAuth2 refresh-token flow |
| **Weather & Maps** | Open-Meteo, Nominatim, Leaflet, OpenStreetMap |
| **Hosting** | Netlify (frontend), Render (backend) |

<details>
<summary><b>📁 Project structure</b></summary>

```
FarMe/
├── frontend/
│   ├── public/_redirects        # SPA routing for Netlify
│   └── src/
│       ├── pages/               # home, dashboard (farm), library, settings,
│       │                        # login, register, forgot/reset-password
│       ├── components/          # sprout chat, avatar studio, BGM player, shared UI
│       ├── services/farmeApi.js # API + weather + geocoding calls
│       ├── utils/               # watering logic, notifications, sfx, chat context, skeleton count
│       └── data/crops.jsx
└── backend/
    └── app/
        ├── routers/             # auth, users, slots, plants, waterings,
        │                        # harvests, notes, notifications, crops, ai
        ├── services/            # auth, user, crop, email (Gmail API), ai (Gemini)
        ├── repositories/        # user, crop, password reset (email verification lives in user)
        ├── models/  schemas/    # SQLAlchemy models (incl. email verification), Pydantic schemas
        ├── core/                # config, security, dependencies, rate limiter,
        │                        # chat encryption, AI prompt
        └── db/                  # database setup + crop seeding
```

</details>

<details>
<summary><b>🔌 API overview</b></summary>
<br>

Interactive docs are served by FastAPI at `/docs` when the backend is running.

| Area | Endpoints |
|---|---|
| **Auth** | `POST /auth/register` · `/auth/login` · `/auth/logout` · `/auth/forgot-password` · `/auth/reset-password` · `/auth/resend-verification` · `GET /auth/verify-email` |
| **Users** | `GET/PATCH/DELETE /users/me` · `PATCH /users/me/email` · `PATCH /users/me/password` |
| **Fields** | `GET/POST /slots` · `PATCH/DELETE /slots/{id}` |
| **Plants** | `POST /slots/{id}/plants` · `POST /slots/{id}/plants/move` · `PATCH/DELETE /plants/{id}` |
| **Care** | `POST /slots/{id}/waterings` · `PATCH/DELETE /harvests/{id}` |
| **Notes** | `POST /slots/{id}/notes` · `PATCH/DELETE /notes/{id}` |
| **Notifications** | `GET /notifications` · `PATCH/DELETE /notifications/{id}` |
| **Crops** | `GET /crops` · `/crops/categories` · `/crops/{key}` |
| **Sprout AI** | `POST /ai/chat` |

</details>

<img src="docs/divider.svg" width="100%" alt="">

# 🔒 Security

FarMe handles real accounts and chat history, so the backend is hardened on several fronts.

| | Protection | How it works |
|:---:|---|---|
| 🚦 | **Rate limiting** | `slowapi`, per client IP: login 5/min, register 10/hr, forgot-password 5/hr, reset-password 10/hr, Sprout chat 20/min, sensitive account actions 5/min. Over the limit returns `429`. |
| 🔑 | **Session revocation** | Every JWT carries the user's `token_version`. Logout, password reset and password change bump it, so older tokens stop working immediately. |
| ✉️ | **Email verification** | New accounts get a 24-hour verification link and can't log in until they verify. Verification can be resent. |
| 🛡️ | **Security headers** | `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and HSTS in production. |
| 🌐 | **CORS** | Only your frontend origin (and localhost for development), with an explicit list of methods and headers. |
| 🔐 | **Encrypted chat history** | Sprout conversations are encrypted with Fernet before they're stored. |
| 🩺 | **Protected diagnostics** | `/db-check` requires a logged-in user. |

<img src="docs/divider.svg" width="100%" alt="">

# 🚀 Run It Locally

### 📋 Requirements

- 🟢 **Node.js** 18+ and npm
- 🐍 **Python** 3.11+
- 🐘 A **PostgreSQL** database (a free [Supabase](https://supabase.com) project works great)
- ✨ A **Gemini API key** from [Google AI Studio](https://aistudio.google.com) *(for Sprout)*
- 📧 **Gmail OAuth2 credentials** *(needed for signup verification and password-reset emails; without them new accounts can't verify their email and log in)*

### 🛠️ Setup

**1️⃣ Clone the repository**
```bash
git clone https://github.com/YOUR-USERNAME/FarMe.git
cd FarMe
```

**2️⃣ Set up the backend**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env`:
```env
DATABASE_URL=postgresql+psycopg://USER:PASSWORD@HOST:5432/postgres
SECRET_KEY=generate-a-long-random-string
FRONTEND_URL=http://localhost:5173
COOKIE_SECURE=false

# Sprout AI
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite

# Optional: set to false to turn off rate limiting (local testing only)
# RATE_LIMIT_ENABLED=true

# Verification + password-reset emails (Gmail API, OAuth2)
GMAIL_CLIENT_ID=your_client_id
GMAIL_CLIENT_SECRET=your_client_secret
GMAIL_REFRESH_TOKEN=your_refresh_token
GMAIL_SENDER=yourfarmeaddress@gmail.com
```

Seed the crop library, then start the API:
```bash
python -m app.db.seed_crops
uvicorn app.main:app --reload
```
> ✅ Tables are created automatically on startup. The API runs at `http://localhost:8000`, with docs at `/docs`.

**3️⃣ Set up the frontend**
```bash
cd ../frontend
npm install
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:8000
```

```bash
npm run dev
```
Open **http://localhost:5173** and start farming! 🌱

<details>
<summary><b>📧 How to get the Gmail OAuth2 credentials</b></summary>
<br>

FarMe sends signup-verification and password-reset emails through the **Gmail API** (no SMTP, no third-party email service).

1. In [Google Cloud Console](https://console.cloud.google.com), create a project and **enable the Gmail API**.
2. Configure the OAuth consent screen and create an **OAuth client ID** (Web application). Add `https://developers.google.com/oauthplayground` as a redirect URI.
3. Open the [OAuth Playground](https://developers.google.com/oauthplayground), click the gear icon, tick **Use your own OAuth credentials**, and paste your client ID and secret.
4. Authorize the scope `https://www.googleapis.com/auth/gmail.send` while signed in as the sender account, then exchange the code for tokens.
5. Copy the **refresh token** into `GMAIL_REFRESH_TOKEN`, and set `GMAIL_SENDER` to that same Gmail address.

The backend exchanges the refresh token for short-lived access tokens automatically and retries once if Google returns a 401.

</details>

<img src="docs/divider.svg" width="100%" alt="">

# ☁️ Deployment

| Part | Host | Settings |
|---|---|---|
| **Frontend** | **Netlify** ([farme-simulation.netlify.app](https://farme-simulation.netlify.app)) | Base directory `frontend` · Build `npm run build` · Publish `dist` · Env `VITE_API_URL=<your Render URL>` |
| **Backend** | **Render** (Web Service) | Root directory `backend` · Build `pip install -r requirements.txt` · Start `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |

**Production environment notes**

- Set `COOKIE_SECURE=true` on the backend. The login cookie then uses `SameSite=None; Secure`, which is required because the frontend and backend live on different domains.
- Set `FRONTEND_URL` to your Netlify URL so CORS and password-reset links point to the right place.
- Keep `SECRET_KEY` long, private and **stable**. It signs login tokens *and* derives the chat encryption key, so changing it logs everyone out and makes saved Sprout chats unreadable.
- Rate limits are per client IP. Make sure your host forwards the real client IP (via the proxy headers), or all users may share one limit.
- Gmail credentials must be set in production, since signup verification depends on them.
- `frontend/public/_redirects` makes page refreshes and deep links (like `/reset-password`) work on Netlify.

<img src="docs/divider.svg" width="100%" alt="">

<a id="the-farmers"></a>
# 🧑‍🌾 The Farmers

From first sketch to first harvest, meet the people behind FarMe.

<table>
<tr>
<td align="center" width="33%">
<a href="https://github.com/danirchvs"><img src="https://avatars.githubusercontent.com/u/191433397?v=4" width="110" alt="Danielle A. Balilla"></a><br>
<b>Danielle A. Balilla</b><br>
<a href="https://github.com/danirchvs">@danirchvs</a><br>
<sub>🎨 UI Design &amp; Frontend</sub>
</td>
<td align="center" width="33%">
<a href="https://github.com/JaredAningalan"><img src="https://avatars.githubusercontent.com/u/191443793?v=4" width="110" alt="Jared Lance S. Aningalan"></a><br>
<b>Jared Lance S. Aningalan</b><br>
<a href="https://github.com/JaredAningalan">@JaredAningalan</a><br>
<sub>⚙️ Backend Developer</sub>
</td>
<td align="center" width="33%">
<a href="https://github.com/JamesMendozaRiniya"><img src="https://avatars.githubusercontent.com/u/191589293?v=4" width="110" alt="James Gabriel S. Mendoza"></a><br>
<b>James Gabriel S. Mendoza</b><br>
<a href="https://github.com/JamesMendozaRiniya">@JamesMendozaRiniya</a><br>
<sub>⚙️ Backend Developer</sub>
</td>
</tr>
</table>

<img src="docs/divider.svg" width="100%" alt="">

# 🌸 Acknowledgment

<table>
<tr>
<td width="160" align="center">
<img src="docs/sprout-happy.png" width="130" alt="Sprout saying thank you"><br>
<sub><i>Sprout says thank you!</i></sub>
</td>
<td>

Building FarMe was a challenging but rewarding experience, and it wouldn't have grown the way it did without the people who supported us.

We sincerely thank our professor in IT 314 · Web Systems and Technologies, **Ms. Darlene Opeña**, for sharing her knowledge, guiding us through every stage of development, and pushing us to build something we're proud of.

We're also grateful to our classmates and friends who tried FarMe and shared their feedback, and to every member of the team for the effort, patience, and teamwork behind this project.

</td>
</tr>
</table>

<br>

<div align="center">

🎓 **IT 314 · Web Systems and Technologies**
College of Informatics and Computing Sciences
**Batangas State University, The National Engineering University, Alangilan Campus**

<br>

<a href="https://farme-simulation.netlify.app"><img src="docs/live-demo.svg" width="380" alt="Visit FarMe live"></a>

<br>

<img src="docs/sprout-shocked.png" width="90" alt="">
<br>
<i>Made with 💚, soil, and a lot of sprouts.</i>
<br><br>
<b>Plant it. Water it. Harvest it.</b> 🌱

</div>