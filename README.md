# Horse Riding Lessons Booking Website: "Long Rein" Starter

A finished booking website for a small riding yard that teaches one rider at a time, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Hollin Moor Riding**, a fictional riding yard near Reeth, North Yorkshire (Europe/London, GBP, en-GB).

A riding school website for people who are nervous, or starting again after years. It opens on a wide, pale fog with a small rider being led across a long horizon, and the words “We’ll walk first.” That horizon never quite leaves the page: the lesson is told along it, the way to the yard is drawn on it, and the booking steps move along it. It answers what people really wonder before they ring: what happens in the hour, how high a horse is next to them, and what happens when it rains.

- **First screen**: a grey horse, a rider and somebody at the horse’s head, small under a very large headline that comes out of the fog word by word. The header stands on the horizon.
- **One lesson, start to finish**: six moments on one line that scrolls sideways. Between the photographs the line turns into a gate, a brush, a girth strap, a walk, a trot and a coiled rope.
- **How high is a horse?**: three horses to one scale and a measuring stick. Slide it to your own height and each horse says where it comes up to on you.
- **Weather and what to wear**: four kinds of weather in four short lines, and the things to wear written over the pegs they hang from.
- **Booking**: a side window with ruled lines like a yard diary and buttons shaped like a girth strap. The Book section shows the next free first lesson. Every booking begins as a request, so the yard can think about the horse.
- **Online booking**: One booking is one private lesson for one rider, with one instructor. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: lessons, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Fog, loden green, wet hay and saddle brown. Sorts Mill Goudy in roman and italic, set very large, with Ysabeau for reading. Quiet photographs in one grey light, graded to the page’s own colour so that the skies end in the page without an edge.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page claims no qualifications, approvals, insurance, awards, years of experience or number of riders. If your country asks for a licence to hire out horses and you hold one, say so in your own words.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (GBP, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Lesson | 60 min | 30 min | £52 |
| On the Ground | 45 min | 15 min | £38 |
| Child’s First Ride | 30 min | 15 min | £32 |
| Private Lesson | 45 min | 30 min | £48 |
| Private Hour | 60 min | 30 min | £60 |
| Moor Walk-Out | 90 min | 30 min | £78 |

Hours: Tuesday 09:00–17:00 · Wednesday 09:00–17:00 · Thursday 09:00–17:00 · Friday 09:00–17:00 · Saturday 08:30–16:00 · Sunday 10:00–15:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5420
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
