# 🇪🇬 NileWays — Egypt Travel & Tourism Platform

**NileWays** is a modern Single Page Application (SPA) designed to showcase curated travel experiences, cultural trips, luxury stays, and private transportation services across Egypt. Users can browse destinations, filter packages, manage their profiles, and submit custom booking or inquiry requests seamlessly.

---

## 📋 Table of Contents
- [Features](#-features)
- [Tech Stack & Tools](#-tech-stack--tools)
- [Project Architecture](#-project-architecture)
- [Application Routes](#-application-routes)
- [Data Flow & Backend Integration](#-data-flow--backend-integration)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Known Limitations & Future Improvements](#-known-limitations--future-improvements)

---

## ✨ Features

- **Interactive Trip Planning:** Users can search by destination, travel date, and traveler count directly from the Home Hero section to launch a customized booking modal.
- **Advanced Filtering & Pagination:** Dedicated `Trips` and `Stays` catalogs with multi-criteria filtering (category, destination, duration, budget/price, and keyword search) plus pagination.
- **Detailed Itineraries:** Dynamic trip detail pages (`/trips/:slug`) featuring day-by-day itineraries, inclusions, pricing calculators, and instant booking triggers.
- **Fleet & Transportation Booking:** Dedicated showcase of private vehicles with an interactive `VehicleRequestModal` for route and transfer inquiries.
- **User Authentication & Profiles:** Full sign-up, login, and profile management powered by **Supabase Auth**, including browser-side avatar compression and a dashboard displaying past and upcoming trip requests.
- **Verified Testimonials & Contact:** Public review system displaying approved traveler experiences (`ShareExperienceForm`), alongside a contact form and embedded OpenStreetMap location.
- **WhatsApp Instant Handoff:** Pre-formatted `wa.me` links generated upon form submission for quick communication with travel specialists.
- **Responsive & Accessible Design:** Built with custom CSS variables, responsive breakpoints, and `prefers-reduced-motion` support.

---

## 🛠 Tech Stack & Tools

### Frontend Core
- **React (`v19.3.1`) & React DOM (`v19.3.1`):** Component-based UI architecture using React Hooks (`useState`, `useEffect`).
- **React Router DOM (`v7.18.6`):** Client-side routing, dynamic URL parameters (`:slug`), and query string handling.
- **JavaScript (ES6+ / JSX):** Primary application language.
- **Lucide React (`v1.77.0`):** Crisp, consistent iconography across all pages and modals.
- **Vanilla CSS3:** Modular stylesheets utilizing CSS Custom Properties (`variables.css`), Flexbox/Grid layouts, and Google Fonts (`DM Sans` & `Playfair Display`).

### Build & Code Quality
- **Vite (`v8.3.6`) & `@vitejs/plugin-react` (`v6.1.2`):** Fast development server with Hot Module Replacement (HMR) and optimized production bundling.
- **ESLint (`v10.14.0`):** Configured with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` to enforce clean code standards.

### Backend & External Services
- **Supabase (`@supabase/supabase-js v2.119.2`):**
  - **Supabase Auth:** Email/password authentication and `user_metadata` storage.
  - **PostgreSQL Database:** Stores `testimonials`, `contact_messages`, `stay_requests`, and `trip_requests`.
  - **Edge Functions:** Serverless functions (`trip-request`, `transportation-request`) handling request processing and email notifications.
- **External Integrations:** WhatsApp API (`wa.me`), OpenStreetMap iframe embeds, and Google Fonts.

---

## 📁 Project Architecture

```text
nileways/
├── index.html                  # Main HTML entry point (#root)
├── package.json                # Dependencies and npm scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint rules and plugins
├── .env                        # Environment variables (ignored by Git)
├── .gitignore                  # Git ignore rules
├── public/                     # Static public assets
└── src/
    ├── main.jsx                # React root mounting, StrictMode & BrowserRouter
    ├── App.jsx                 # Central route definitions
    ├── assets/
    │   └── images/             # Local imagery for destinations, trips, stays, and UI
    ├── components/             # Reusable global UI components
    │   ├── AuthLayout/         # Shared visual wrapper for Login & Register pages
    │   ├── Footer/             # Site-wide footer with navigation & contact links
    │   ├── Navbar/             # Responsive navigation bar with live auth state
    │   └── PlanTripModal/      # Interactive trip booking & cost estimation modal
    ├── data/                   # Local structured datasets
    │   ├── trips.js            # Static catalog of Egypt trips and itineraries
    │   └── stays.js            # Static catalog of hotels, Nile cruises, and resorts
    ├── layouts/                # Reserved for page layout wrappers
    ├── lib/
    │   └── supabase.js         # Initialized Supabase client instance
    ├── pages/                  # Route-level page components
    │   ├── About/
    │   ├── Contact/
    │   ├── EditProfile/
    │   ├── Home/
    │   ├── Login/
    │   ├── Profile/
    │   ├── Register/
    │   ├── Stays/
    │   ├── Transportation/
    │   ├── TripDetails/
    │   └── Trips/
    ├── sections/               # Feature-specific UI sections grouped by page
    │   ├── About/              # AboutHero, WhoWeAre, JourneySimple
    │   ├── Contact/            # ContactForm, ContactInfo
    │   ├── Home/               # Hero, Destinations, Journeys, Testimonials, ShareExperienceForm
    │   ├── Stays/              # StaysHero, StaysFilters, StaysList, StayRequestModal
    │   ├── Transportation/     # Hero, Features, Fleet, VehicleRequestModal
    │   └── Trips/              # TripsHero, TripsFilters, TripsList
    ├── services/               # Supabase database abstraction layer
    │   ├── contactService.js       # Inserts inquiries into `contact_messages`
    │   ├── stayRequestsService.js  # Inserts accommodation bookings into `stay_requests`
    │   └── testimonialsService.js  # Fetches approved & submits new `testimonials`
    └── styles/                 # Global styling architecture
        ├── global.css          # CSS reset, font imports, and base element styles
        └── variables.css       # Color palette (gold/dark theme), typography, spacing & radii
```

---

## 🗺 Application Routes

All routes are configured inside `src/App.jsx`:

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` | Landing page featuring the trip planner Hero, Destinations, Featured Journeys, and Testimonials. |
| `/about` | `About` | Company story, mission (`WhoWeAre`), and step-by-step booking workflow (`JourneySimple`). |
| `/trips` | `Trips` | Full trips catalog with multi-criteria filtering, search, and pagination. |
| `/trips/:slug` | `TripDetails` | Detailed view of a specific trip (itinerary, highlights, pricing) with booking modal trigger. |
| `/stays` | `Stays` | Accommodations catalog (hotels, resorts, cruises) with filters and `StayRequestModal`. |
| `/transportation` | `Transportation` | Private transfer services, vehicle fleet showcase, and `VehicleRequestModal`. |
| `/contact` | `Contact` | Contact form, direct contact details, and embedded OpenStreetMap. |
| `/login` | `Login` | User sign-in page using Supabase Auth. |
| `/register` | `Register` | User registration page with form validation and terms agreement. |
| `/profile` | `Profile` | Authenticated user dashboard displaying profile info and past/upcoming `trip_requests`. |
| `/profile/edit` | `EditProfile` | Profile editor allowing updates to name, phone, timezone, and compressed avatar image. |

---

## 🔄 Data Flow & Backend Integration

1. **State Management:** Managed locally within components using React Hooks (`useState`, `useEffect`) and passed down via `props`.
2. **Catalog Data:** Trips (`src/data/trips.js`) and Stays (`src/data/stays.js`) are served locally for instant filtering, searching, and slug lookups without network latency.
3. **Database Operations (`src/services/`):**
   - **Contact:** `contactService.js` inserts records directly into the `contact_messages` table.
   - **Stays:** `stayRequestsService.js` inserts accommodation inquiries into the `stay_requests` table.
   - **Testimonials:** `testimonialsService.js` queries approved rows from `testimonials` and inserts new user submissions with an unapproved status pending moderation.
4. **Edge Functions:**
   - `PlanTripModal` invokes the `trip-request` Edge Function to persist custom/catalog trip bookings and trigger email notifications.
   - `VehicleRequestModal` invokes the `transportation-request` Edge Function to process fleet transfer requests.
5. **Authentication & Session Handling:**
   - `Navbar` subscribes to `supabase.auth.onAuthStateChange` to dynamically toggle between **Log In** and **Profile** links.
   - `Profile` and `EditProfile` verify active sessions on mount, redirecting unauthenticated users to `/login`.
   - `Profile` queries `trip_requests` matching the logged-in user's email address.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- An active **Supabase** project with the required tables (`testimonials`, `contact_messages`, `stay_requests`, `trip_requests`) and Edge Functions (`trip-request`, `transportation-request`) configured.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd nileways
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root of the `nileways/` directory (see [Environment Variables](#-environment-variables)).

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

---

## 🔐 Environment Variables

Create a `.env` file in the root directory and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_or_publishable_key
```

> **Security Note:** Never expose your Supabase `service_role` key in `.env` files prefixed with `VITE_`, as `VITE_*` variables are bundled into client-side code. Ensure Row Level Security (RLS) policies are properly enabled on all Supabase tables.

---

## 📜 Available Scripts

In the project directory, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR. |
| `npm run build` | Bundles the application for production into the `dist/` folder. |
| `npm run preview` | Locally previews the production build from `dist/`. |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files to check for code issues. |

---

## 📌 Known Limitations & Future Improvements

- **Routing Enhancements:** Add a catch-all `404 Not Found` route (`path="*"`) and align footer destination links (e.g., `/destinations/cairo-giza`) with existing query-filtered routes (`/trips?destination=...`).
- **Filter State Synchronization:** Lift filter state cleanly between `Trips` and `TripsFilters` so UI controls stay synchronized with URL query parameters (`?destination=...`).
- **Currency Consistency:** Standardize currency display across all sections (currently `Journeys` displays `EGP`, while `Trips`, `Stays`, and `Transportation` display `$`).
- **Auth UI Features:** Implement Google OAuth flow and password reset functionality in `Login` and `Register`.
- **Codebase Cleanup:** Remove unused Vite boilerplate stylesheets (`src/App.css`, `src/index.css`).