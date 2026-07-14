# GhazGo — Build Plan (for building it yourself with Claude Code)

You are non-technical and will build this with Claude's help. This file is your
instruction manual. Work top to bottom; each milestone produces something you can see.

## Recommended stack (chosen for beginners — minimal setup, no server management)
- **App**: React Native + **Expo** (one codebase → iOS & Android; Expo handles builds
  and App Store submission via EAS)
- **Backend**: **Supabase** (hosted Postgres database + auth + realtime + storage;
  free tier is enough to launch). No servers to run.
- **Auth**: Supabase phone auth (SMS OTP via Twilio integration)
- **Maps**: react-native-maps (Google Maps SDK) — free tier covers early usage
- **Payments**: start CASH-ONLY. Add CliQ / Zain Cash / eFAWATEERcom later —
  each requires a merchant agreement (paperwork, not code). Do not block launch on this.
- **Push notifications**: Expo Notifications (dealer gets new-request alerts)

## One app or two?
Build ONE Expo app with two roles. After login the account's role (customer|dealer)
decides which UI it shows. Simpler to build and maintain; can split later.

## Database (Supabase tables)
users        id, phone, name, role ('customer'|'dealer'), created_at
addresses    id, user_id, label ('Home'), area, street, building, floor, lat, lng
dealers      id, user_id, business_name, price_jd (numeric), rating, is_online (bool),
             lat, lng (updated while online)
orders       id, customer_id, dealer_id (nullable until matched), address_id,
             qty (int), urgent (bool), pay_method ('cash'|'cliq'|'zaincash'|'card'),
             cylinder_price, delivery_fee, urgent_fee, total,
             status ('requested'|'matched'|'accepted'|'picked_up'|'on_the_way'|
                     'delivered'|'cancelled'|'declined_timeout'),
             created_at, accepted_at, delivered_at
order_events id, order_id, status, created_at   -- audit trail / progress stepper
ratings      id, order_id, stars (1-5), comment

## Matching logic (runs as a Supabase Edge Function)
1. Customer creates order (status 'requested')
2. Function finds online dealers within X km, sorted by distance
3. Sends push notification to nearest dealer; 15s to accept
4. Accept → status 'accepted', dealer_id set. Timeout/decline → next dealer
5. No dealers → notify customer "no dealers available"

## Live tracking
Dealer app writes its GPS position to the order row every few seconds while
status is on_the_way; customer app subscribes via Supabase Realtime and moves
the truck pin. ETA = simple distance/speed estimate at first.

## Milestones (do them in order; each is a good Claude Code session)
1. **Setup** (1 evening) — install Node.js + Expo; create blank app; run it on your
   phone with Expo Go. Ask Claude: "Set up a new Expo app with TypeScript and
   React Navigation."
2. **Static screens** (2–4 evenings) — recreate the screens from the handoff README
   with hardcoded data. Give Claude Code this bundle and ask it to implement
   screen by screen.
3. **Supabase + auth** (1–2 evenings) — create Supabase project; phone OTP login;
   users table; role picker on first launch.
4. **Ordering** (2–3 evenings) — create order → confirm sheet → order row in DB;
   orders list reads from DB.
5. **Dealer side + matching** (3–4 evenings) — online toggle, incoming request via
   push + realtime, accept/decline, Edge Function matcher.
6. **Tracking** (2–3 evenings) — real map, dealer GPS updates, live pin + status stepper.
7. **Polish** (ongoing) — delivered flow + ratings, reorder, Arabic RTL (i18n),
   empty/error states.
8. **Ship** — Apple Developer account ($99/yr) + Google Play ($25 once);
   `eas build` + `eas submit`; App Store review needs a privacy policy page.

## Costs to expect
Supabase free tier → $25/mo when you grow · SMS OTP ~$0.05/message (Twilio) ·
Google Maps free tier → pay-as-you-go · Apple $99/yr · Google $25 once.

## What to say to Claude Code to start
"Read design_handoff_ghazgo/README.md and BUILD_PLAN.md. Set up milestone 1,
then implement the customer Home screen from the handoff spec as a React Native
screen with hardcoded data."

## Rules of thumb while building
- One milestone at a time; always keep the app runnable
- Paste full error messages to Claude — debugging is normal, not failure
- Launch cash-only in one neighborhood of Amman with 2–3 dealers you know
- Do not add features not in this plan until real users ask for them
