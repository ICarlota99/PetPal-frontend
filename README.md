# PetPal Frontend

Next.js + React + TypeScript frontend for PetPal.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Recharts (weight graphs)
- JWT auth via localStorage

## Setup

```bash
cd PetPal-frontend
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL (e.g. `http://localhost:8000/api`) |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Welcome / landing |
| `/login` | Login |
| `/register` | Register |
| `/dashboard` | Pet list |
| `/pets/new` | Add pet |
| `/pets/[id]` | Pet detail |
| `/pets/[id]/gallery` | Photo gallery |
| `/pets/[id]/logs` | Journal |
| `/pets/[id]/trackers` | Health trackers + weight chart |

## Deploy (Vercel)

1. Connect this repo to Vercel
2. Set `NEXT_PUBLIC_API_URL` to your deployed backend URL
3. Deploy
