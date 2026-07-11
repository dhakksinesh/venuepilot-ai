# 🏟️ VenuePilot AI

> **VenuePilot AI:** Your Smart Physical Event Experience Assistant.

VenuePilot AI is a full-stack Next.js application that connects your Google Calendar, Maps, Weather, Places, Directions, Gemini AI, and Gmail to give you everything you need before heading to an event — traffic-aware departure times, weather-based packing tips, nearby parking/food/hotels, and an AI-generated briefing sent straight to your inbox.

---

## 🚀 Live Demo

[Try VenuePilot AI](https://venuepilot-ai.vercel.app)

---

## ✨ Features

- **Google Calendar Integration:** Automatically fetches your upcoming events that have associated physical locations.
- **Geocoding & Maps:** Converts event addresses to coordinates and maps the location.
- **Google Weather:** Checks conditions specifically at the time of your event to give you tailored recommendations.
- **Google Places:** Suggests top 3 nearby parking spots, restaurants, and hotels near the venue.
- **Google Directions API:** Automatically calculates travel time using expected traffic based on when you need to leave.
- **Gemini AI Briefing:** Generates a concise, helpful summary, highlighting what to wear, when to leave, and tips for the event day.
- **Gmail Integration:** Sends a nicely formatted briefing reminder straight to your inbox with a single click.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS, PostCSS, Autoprefixer |
| Auth | next-auth v5 (Google OAuth 2.0) |
| Google APIs | googleapis npm package, Distance Matrix, Maps JS API |
| AI | @google/generative-ai (Gemini 2.5 Flash) |
| State Management | React Context API |
| Icons | lucide-react |
| Dates | date-fns |
| Theming | next-themes |
| Testing | Vitest + Testing Library + jsdom |
| Deployment | Docker + Google Cloud Run |

---

## 🏗️ Architecture

VenuePilot AI follows the **Next.js 14 App Router** architecture with a mix of server and client components.

```mermaid
graph TB
    subgraph Browser
        Layout["Layout (Server)"]
        Page["Page (Server)"]
        subgraph ClientComponents["Client Components"]
            Dashboard
            EventCard
            MapView
            WeatherWidget
            NearbyPlaces
            TravelInfo
            GeminiBriefing
            EmailReminder
        end
        Context["EventContext (React Context)"]
    end

    subgraph NextAPI["Next.js API Routes"]
        Auth["/api/auth"]
        Calendar["/api/calendar"]
        Geocode["/api/geocode"]
        Weather["/api/weather"]
        Places["/api/places"]
        Directions["/api/directions"]
        Gemini["/api/gemini"]
        Gmail["/api/gmail"]
    end

    subgraph Google["Google Services"]
        OAuth["Google OAuth"]
        CalendarAPI["Google Calendar"]
        MapsAPI["Google Maps / Geocoding"]
        WeatherAPI["Google Weather"]
        PlacesAPI["Google Places"]
        DirectionsAPI["Google Directions"]
        GeminiAI["Gemini AI"]
        GmailAPI["Gmail API"]
    end

    Layout --> Page
    Page --> Dashboard
    Dashboard --> Context
    Dashboard --> Calendar
    Dashboard --> Geocode
    Dashboard --> Weather
    Dashboard --> Places
    Dashboard --> Directions
    Gemini --> Context
    EmailReminder --> Gmail
    Context --> EventCard
    Context --> MapView
    Context --> WeatherWidget
    Context --> NearbyPlaces
    Context --> TravelInfo
    Context --> GeminiBriefing

    Auth --> OAuth
    Calendar --> CalendarAPI
    Geocode --> MapsAPI
    Weather --> WeatherAPI
    Places --> PlacesAPI
    Directions --> DirectionsAPI
    Gemini --> GeminiAI
    Gmail --> GmailAPI
```

**Data flow:**
1. User signs in via Google OAuth (next-auth v5)
2. Server component (`page.jsx`) checks session — renders `LoginButton` or `Dashboard`
3. `Dashboard` fetches calendar events from `/api/calendar`
4. User selects an event → `Dashboard` fires parallel API calls for geocoding, weather, directions, and nearby places
5. Data flows through **EventContext** to child components (`WeatherWidget`, `MapView`, `TravelInfo`, `NearbyPlaces`, `GeminiBriefing`)
6. `EmailReminder` sends the full briefing via `/api/gmail`

---

## 📁 Project Structure

<details>
<summary>Click to expand</summary>

```
venuepilot-ai/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.js
│   │   ├── calendar/
│   │   │   └── route.js
│   │   ├── weather/
│   │   │   └── route.js
│   │   ├── places/
│   │   │   └── route.js
│   │   ├── directions/
│   │   │   └── route.js
│   │   ├── geocode/
│   │   │   └── route.js
│   │   ├── gemini/
│   │   │   └── route.js
│   │   └── gmail/
│   │       └── route.js
│   ├── components/
│   │   ├── Auth/
│   │   │   └── LoginButton.jsx
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx
│   │   ├── EventCard/
│   │   │   └── EventCard.jsx
│   │   ├── MapView/
│   │   │   └── MapView.jsx
│   │   ├── WeatherWidget/
│   │   │   └── WeatherWidget.jsx
│   │   ├── NearbyPlaces/
│   │   │   └── NearbyPlaces.jsx
│   │   ├── TravelInfo/
│   │   │   └── TravelInfo.jsx
│   │   ├── GeminiBriefing/
│   │   │   └── GeminiBriefing.jsx
│   │   ├── EmailReminder/
│   │   │   └── EmailReminder.jsx
│   │   └── UI/
│   │       ├── LoadingSkeleton.jsx
│   │       ├── ErrorState.jsx
│   │       ├── EmptyState.jsx
│   │       ├── ThemeToggle.jsx
│   │       └── Toast.jsx
│   ├── context/
│   │   └── EventContext.jsx
│   ├── hooks/
│   │   └── useCalendarEvents.js
│   ├── utils/
│   │   ├── dateUtils.js
│   │   └── locationUtils.js
│   ├── lib/
│   │   ├── googleCalendar.js
│   │   ├── googleWeather.js
│   │   ├── googlePlaces.js
│   │   ├── googleDirections.js
│   │   ├── geminiAI.js
│   │   ├── googleGmail.js
│   │   └── cache.js
|   ├── privacy-policy/
|   |   └── page.js
│   ├── providers.jsx
│   ├── layout.jsx
│   ├── page.jsx
│   └── globals.css
├── __tests__/
│   ├── utils/
│   │   ├── dateUtils.test.js
│   │   └── locationUtils.test.js
│   ├── components/
│   │   ├── WeatherWidget.test.jsx
│   │   └── TravelInfo.test.jsx
│   └── api/
│       ├── calendar.test.js
│       └── weather.test.js
├── auth.js
├── jsconfig.json
├── postcss.config.js
├── .env
├── .env.example
├── .gitignore
├── Dockerfile
├── next.config.js
├── tailwind.config.js
├── vitest.config.js
├── vitest.setup.js
├── package.json
└── README.md
```

</details>

---

## ✅ Prerequisites

Before you begin, make sure you have the following:

- **Node.js** v20 or higher
- **npm** v9 or higher
- **Docker** (for Cloud Run deployment)
- A **Google Cloud Project** with billing enabled
- A **Gemini API key** from [Google AI Studio](https://aistudio.google.com/)
- Basic familiarity with Google Cloud Console (OAuth, API keys)

---

## 🛠️ Local Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/dhakksinesh/venuepilot-ai.git
   cd venuepilot-ai
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up Environment Variables:**

   Rename `.env.example` to `.env` and fill in the missing values.

   > **Tip:** Generate a `NEXTAUTH_SECRET` with this command (works on Mac, Linux, and Windows):
   > ```bash
   > node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   > ```

4. **Google Cloud Console Setup:**
   - Enable the following APIs in your Google Cloud Project:
     - Google Calendar API
     - Gmail API
     - Distance Matrix API
     - Directions API
     - Places API
     - Maps JavaScript API
     - Weather API
     - Geocoding API
   - Configure the **OAuth Consent Screen** (add scopes: `userinfo.email`, `userinfo.profile`, `calendar.readonly`, `gmail.send`).
   - Create OAuth 2.0 Client IDs (add `http://localhost:8080/api/auth/callback/google` as an Authorized redirect URI).
   - Create an API key with restrictions for `NEXT_PUBLIC_MAPS_API_KEY`.

5. **Run Local Server:**

   ```bash
   npm run dev
   ```

---

## ☁️ Google Cloud Run Deployment

This app is containerized using Docker and is designed to run seamlessly on Google Cloud Run leveraging Secret Manager.

### 1. Authenticate

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

### 2. Enable GCP services

```bash
gcloud services enable run.googleapis.com
gcloud services enable secretmanager.googleapis.com
gcloud services enable artifactregistry.googleapis.com
```

### 3. Store secrets in Secret Manager

```bash
echo -n "your_value" | gcloud secrets create NEXTAUTH_SECRET --data-file=-
echo -n "your_value" | gcloud secrets create GOOGLE_CLIENT_ID --data-file=-
echo -n "your_value" | gcloud secrets create GOOGLE_CLIENT_SECRET --data-file=-
echo -n "your_value" | gcloud secrets create GOOGLE_MAPS_API_KEY --data-file=-
echo -n "your_value" | gcloud secrets create NEXT_PUBLIC_MAPS_API_KEY --data-file=-
echo -n "your_value" | gcloud secrets create GEMINI_API_KEY --data-file=-
echo -n "your_value" | gcloud secrets create GEMINI_MODEL --data-file=-
echo -n "your_value" | gcloud secrets create AUTH_TRUST_HOST --data-file=-
```

### 4. Build and push image

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/venuepilot-ai
```

### 5. Deploy to Cloud Run

```bash
gcloud run deploy venuepilot-ai \
  --image gcr.io/YOUR_PROJECT_ID/venuepilot-ai \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-secrets="NEXTAUTH_SECRET=NEXTAUTH_SECRET:latest,GOOGLE_CLIENT_ID=GOOGLE_CLIENT_ID:latest,GOOGLE_CLIENT_SECRET=GOOGLE_CLIENT_SECRET:latest,GOOGLE_MAPS_API_KEY=GOOGLE_MAPS_API_KEY:latest,NEXT_PUBLIC_MAPS_API_KEY=NEXT_PUBLIC_MAPS_API_KEY:latest,GEMINI_API_KEY=GEMINI_API_KEY:latest,GEMINI_MODEL=GEMINI_MODEL:latest,AUTH_TRUST_HOST=AUTH_TRUST_HOST:latest" \
  --set-env-vars="NEXTAUTH_URL=https://YOUR_CLOUDRUN_URL,NODE_ENV=production"
```

### 6. After first deploy

Get your Cloud Run URL and update:

- `NEXTAUTH_URL` secret with the real Cloud Run URL.
- Google OAuth redirect URI in Google Cloud Console.
- Authorized JavaScript origins in Google Cloud Console.

---

## 🔑 Environment Variables Reference

| Variable Name               | Context        | Purpose                                                              |
|-----------------------------|----------------|----------------------------------------------------------------------|
| `NEXTAUTH_URL`              | App NextAuth   | Base domain of the application (localhost or Cloud Run URL)          |
| `NEXTAUTH_SECRET`           | App NextAuth   | Used to encrypt NextAuth.js JWTs                                     |
| `AUTH_TRUST_HOST`           | App NextAuth   | Set to `true` to trust the host header (required for Cloud Run)      |
| `GOOGLE_CLIENT_ID`          | Server Only    | Required for Google OAuth Provider                                   |
| `GOOGLE_CLIENT_SECRET`      | Server Only    | Required for Google OAuth Provider                                   |
| `GOOGLE_MAPS_API_KEY`       | Server Only    | Full access API key (Directions, Distance Matrix, Places, Weather)   |
| `NEXT_PUBLIC_MAPS_API_KEY`  | Client Public  | Client-side restricted API key for rendering Maps JS UI              |
| `GEMINI_API_KEY`            | Server Only    | Key for Gemini interactions                                          |
| `GEMINI_MODEL`              | Server Only    | Specify Gemini model (e.g. `gemini-2.5-flash`)                       |

---

## 🧪 Testing

Vitest is configured for test-driven development.

```bash
npm run test     # Run tests
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run linter
```
