# Bumpa Loyalty — Frontend

Customer-facing dashboard that displays achievement progress, badge tiers, and reward tracking. Built with Next.js, React, and Tailwind CSS.

---

## Setup


```bash


# Clone the repository
git clone https://github.com/Emmanuel-Olawuni/bumpa_assessment_frontend.git
cd bumpa_assessment_frontend

# Install dependencies
npm install

# Create environment file
echo 'NEXT_PUBLIC_API_URL=http://localhost:8000/api' > .env.local

# Start dev server
npm run dev
```

Visit **http://localhost:3000** — redirects to `/achievements`.

> Make sure your Laravel backend is running (`php artisan serve`) before starting the frontend.

---

## Environment Variables

| Variable              | Default                     | Description                         |
| --------------------- | --------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api` | Laravel API base URL                |
| `NEXT_PUBLIC_USER_ID` | `1`                         | User ID to display achievements for |

---

## Features

- **Achievement Cards** — Displays all unlocked achievements with icons, descriptions, and unlock dates.
- **Badge Progress** — Shows current badge tier with a gradient progress bar toward the next badge.
- **Stats Overview** — Quick-view cards for unlocked count, remaining, percentage, and next badge.
- **Badge Roadmap** — Visual timeline of all badge tiers (Beginner → Bronze → Silver → Gold → Platinum) with active/past/locked states.
- **Up Next Section** — Previews the next 3 locked achievements the user is closest to earning.
- **Cashback Banner** — Highlights the ₦300 cashback reward for each badge unlock.
- **Light/Dark Mode** — Toggle in the header. Saves preference to localStorage and respects system preference on first visit.
- **Loading Skeleton** — Pulse animation while data loads.
- **Error State** — Friendly error screen with retry button and backend URL hint.
- **Responsive** — Works on mobile, tablet, and desktop.

---

## Project Structure

```
app/
├── layout.tsx                 # Root layout with metadata and fonts
├── globals.css                # Tailwind imports and CSS variables
├── page.tsx                   # Redirects to /achievements
└── achievements/
    └── page.tsx               # Main dashboard (fetches API, renders UI)
```

---

## CORS Setup (Laravel Backend)

The frontend runs on `localhost:3000` and the backend on `localhost:8000`. Update your Laravel CORS config to allow cross-origin requests:

In `config/cors.php`:

```php
'allowed_origins' => ['http://localhost:3000'],
```

---

## API Integration

The dashboard consumes a single endpoint:

```
GET {API_BASE_URL}/users/{USER_ID}/achievements
```

Response fields used by the frontend:

- `unlocked_achievements` — list of achievement names
- `unlocked_achievements_details` — name, description, icon, unlocked_at for each
- `next_available_achievements` — next 3 locked achievements
- `current_badge` / `current_badge_details` — current tier name, icon, color
- `next_badge` / `next_badge_details` — next tier info with required achievement count
- `remaining_to_unlock_next_badge` — integer for progress calculation
- `total_achievements` / `total_unlocked` — for percentage and stat cards

---

## Tech Stack

- **Next.js 16** — React framework with App Router
- **React 19** — UI components
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Utility-first styling
