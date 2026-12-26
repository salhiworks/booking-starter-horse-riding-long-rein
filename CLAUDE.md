# Horse Riding Lessons "Long Rein" Starter: project rules

A one-page booking website, shipped as **Hollin Moor Riding**, a fictional riding yard near Reeth, North Yorkshire (Europe/London, GBP, en-GB), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one private lesson for one rider, with one instructor.** It is a request until the owner confirms it (`autoConfirm: false` in the preset); the owner may switch to instant confirmation in the dashboard, and every sentence on the page follows the setting.

- The page claims no qualifications, approvals, insurance, awards, years of experience or number of riders. If your country asks for a licence to hire out horses and you hold one, say so in your own words.
- No promise that riding is safe or good for anybody’s health. The page says plainly that people who ride come off sooner or later.
- Limits for height, weight and age are said as “ring and ask us”. The website cannot check them, so it gives no numbers.
- The yard chooses the horse. The page never offers a choice of horse or instructor, because the booking window cannot take one.
- The horses and people in the sample photographs are invented. Replace them with your own, and show riders only with their permission.
- The measuring stick compares heights with ordinary body proportions. It is a picture to help people imagine a horse, and says nothing about which horse suits a rider.
- Sample facts to check: the hat included in the price, an adult at the rail, no dogs, the bench and the kettle, Mondays closed, paying at the yard, and every landmark on the way.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- group lessons, or two riders at the same time
- choosing a horse or an instructor
- packages, memberships, gift cards or any payment online
- checking a rider’s height, weight or age
- rescheduling online or reminders by text
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (required) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, The lesson, On the ground, The horses, Lessons & prices, Weather and what to wear, Questions, Book, Visit, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| Header: the name, the section links, Book and the phone menu. It stands on the horizon of the first screen | `src/components/Header.tsx` |
| First screen: the fog, the headline, the first lesson with its price | `src/components/Hero.tsx` (`#top`) |
| One lesson along one line: six moments, and what the line turns into between them | `src/components/Lesson.tsx` (`#lesson`) |
| Why everyone starts on the ground, with the lesson that stays there | `src/components/Ground.tsx` (`#ground`) |
| Three horses to scale and the measuring stick | `src/components/Horses.tsx` (`#horses`) |
| Lessons and prices in two columns | `src/components/Services.tsx` (`#services`) |
| Weather, and what to wear on the pegs | `src/components/Weather.tsx` (`#weather`) |
| Questions and answers | `src/components/Questions.tsx` (`#questions`) |
| The view from the saddle, the next free first lesson, and Book | `src/components/Book.tsx` (`#book`) |
| The lane, the address, the week’s hours and the way with its landmarks | `src/components/Visit.tsx` (`#visit`) |
| The grazing horse, the links again, owner login | `src/components/Footer.tsx` |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- The page colour is the colour of the fog in the photographs. Change `--paper` only together with the pictures.
- The first screen is measured on its two photographs: the horizon lies at 78.9 % of the wide one and 68.3 % of the tall one (`--hy` and `--pic` in `src/styles/tokens.css`). A new picture needs its horizon in the same place.
- In `Lesson.tsx` every drawing enters and leaves at y = 60. Keep that, or the line breaks.
- The measuring stick is true only for the photograph named in `MEASURED` in `Horses.tsx`. With any other picture the line across the horses is left out and the stick lies under the picture. The sentences keep working.
- One weight of Goudy, never bold and never in capitals. Slanted text is always the Goudy italic, because Ysabeau is loaded upright only.
- Every line on the page is 1 to 2 px of the same ink. No shadows, rounded corners, cards or labels over headings.
- Look at the tack before you use a picture: legs, girth, bridle, reins, and a fastened helmet on every rider.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5420
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.
