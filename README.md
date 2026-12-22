# Peace Consultancy — Multi-Domain Advisory MVP

Production-ready Single-Page Application (SPA) built with **React 18, TypeScript, Vite, Tailwind CSS**, a **Vercel Serverless API** (`/api/inquiries`), and a **PostgreSQL/Supabase migration** (`supabase/migrations/001_initial_schema.sql`).

## Project Structure
```
peace-consultancy-mvp/
├── api/
│   └── inquiries.ts                      # Serverless POST /api/inquiries handler
├── src/
│   ├── components/
│   │   ├── ContactSection.tsx            # Section 9: Reach Out / Quote Form
│   │   └── DomainSection.tsx             # Reusable view for Sections 1–8
│   ├── data/
│   │   └── domains.ts                    # Standard domain data & contact config
│   ├── types/
│   │   └── domain.ts                     # TypeScript interfaces
│   ├── App.tsx                           # Tabbed SPA shell & navigation
│   ├── index.css                         # Tailwind entry
│   └── main.tsx                          # React root
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql        # PostgreSQL tables & indexes
├── .env.example
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Setup
```bash
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173`.

## Deploy to Vercel
```bash
npm i -g vercel
vercel login
vercel --prod
```
