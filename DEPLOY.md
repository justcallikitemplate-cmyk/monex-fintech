# Monex — Deployment Guide

## Prerequisites
- Node.js 20 LTS or newer
- npm 10+
- Git
- Vercel account (free)

## 1. Install & verify locally

```bash
cd monex
npm install
npm run lint
npm run build
npm run dev
```

Open:
- http://localhost:3000 → Showcase (7 frames)
- http://localhost:3000/app → Interactive app

## 2. Deploy to Vercel (recommended)

### CLI
```bash
npm i -g vercel
vercel login
vercel          # preview
vercel --prod   # production
```

### GitHub (best for continuous deploys)
```bash
git init
git add .
git commit -m "Monex fintech — showcase + interactive app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/monex.git
git push -u origin main
```

Then:
1. https://vercel.com/new
2. Import the repository
3. Framework: Next.js (auto-detected)
4. No environment variables required
5. Deploy

You will receive a public URL like:
`https://monex-xxxx.vercel.app`

## 3. What to verify after deploy

- [ ] `/` shows 7 phone frames with real screens
- [ ] `/app` is fully interactive (tabs, FAB, Send Money, balance update)
- [ ] Mobile: full-screen app, no horizontal scroll
- [ ] Desktop: phone frame centered
- [ ] Console has no errors

## Notes

- All data is mock / in-memory
- PWA manifest is included (Add to Home Screen on mobile)
- Theme color: #0B0E15
