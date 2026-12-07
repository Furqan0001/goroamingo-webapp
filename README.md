writing{variant="document" id="73519"}
# GoRoamingo

**Discover Kashmir. Experience it differently.**

GoRoamingo is a Kashmir-focused travel platform designed to help travellers discover the beauty, culture, hospitality, and experiences of Kashmir.

Rather than offering only standard travel packages, GoRoamingo focuses on meaningful travel experiences — from exploring scenic destinations and finding unique stays to discovering local food, adventure activities, and cultural heritage.

Travellers can explore experiences and submit customised trip enquiries to plan a journey that matches their interests.

## Features

- **Experience Discovery** — Explore travel, stays and accommodation, adventure, food and cuisine, and culture and heritage.
- **Experience Detail Pages** — Dedicated pages with photography, descriptions, highlights, travel tips, and seasonal information.
- **Explore Kashmir** — Discover popular destinations, offbeat locations, seasonal travel guides, and local hospitality.
- **Custom Trip Enquiries** — Submit travel preferences, dates, budget, traveller details, and special requests.
- **Email Notifications** — Receive enquiry notifications through a Supabase Edge Function and Resend.
- **Responsive Design** — Designed to provide a smooth experience across desktop, tablet, and mobile devices.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| React Router | Page navigation |
| CSS | Styling and responsive layouts |
| Lucide React | Icons |
| Supabase | Database and backend services |
| Supabase Edge Functions | Server-side enquiry notifications |
| Resend | Email delivery |

## Project Structure

```text
goroamingo/
├── public/
│   └── images/
│       ├── experiences/
│       ├── hospitality/
│       ├── places/
│       └── seasons/
├── src/
│   ├── components/
│   ├── data/
│   ├── lib/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── supabase/
│   └── functions/
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (22 or later recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Furqan0001/goroamingo-webapp.git
```

### 2. Navigate to the project

```bash
cd goroamingo-webapp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your Supabase project credentials.

Never commit your actual `.env` file or private API keys to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 6. Create a production build

```bash
npm run build
```

## Backend & Email Notifications

GoRoamingo uses Supabase to store trip enquiries.

Email notifications are handled through a Supabase Edge Function integrated with Resend.

The notification function uses the following server-side secrets:

- `RESEND_API_KEY`
- `NOTIFICATION_EMAIL`
- `WEBHOOK_SECRET`

These should be configured securely in the Supabase project and must never be exposed in frontend code.

## Current Development Status

- [x] Core website structure
- [x] Responsive navigation and homepage
- [x] Experience discovery section
- [x] Five experience detail pages
- [x] Explore Kashmir page
- [x] Destination and offbeat location guides
- [x] Seasonal travel information
- [x] Trip enquiry form
- [x] Supabase integration
- [x] Email enquiry notifications
- [ ] Production deployment
- [ ] Further improvements and new features

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

## Project

**GoRoamingo** — A new way to discover and experience Kashmir.

GitHub: https://github.com/Furqan0001/goroamingo-webapp