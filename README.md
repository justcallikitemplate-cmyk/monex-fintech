# Monex — Fintech (Dark + Lime)

Interactive fintech showcase + mobile app.

## Routes

| Path | Description |
|------|-------------|
| `/` | Showcase board with 7 iPhone frames |
| `/app` | Interactive app (Home, Analytics, Crypto, Settings, Send Money) |

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Motion (`motion/react`)
- Lucide React
- Manrope font

## Local development

```bash
# Node 20+ recommended
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run lint
npm run build
npm start
```

## Deploy to Vercel

### Option A — CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option B — GitHub
1. Create a new GitHub repository
2. Push this project:
   ```bash
   git init
   git add .
   git commit -m "Monex fintech app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USER/monex.git
   git push -u origin main
   ```
3. Go to [vercel.com/new](https://vercel.com/new) → Import the repo → Deploy (no env vars needed)

## Assumptions

- All data is local mock (no backend)
- Reference design tokens from the Prompt Master spec
- Avatars use monogram fallbacks
- Some advanced motion (Lenis, full 3D tilt, particle burst) simplified for reliability

## Project structure

```
src/
  app/           # Next.js App Router pages
  components/    # PhoneFrame, BottomNav, MonexApp
  context/       # MonexProvider state
  hooks/
  lib/           # data, format, motion presets
  screens/       # Home, Analytics, Crypto, Settings, SendMoney
public/          # icons, manifest, robots
```
