# Handoff: GhazGo — LPG Cylinder Delivery (Jordan)

## Overview
GhazGo connects households in Jordan with local gas (LPG cylinder) dealers, Uber-style:
a customer orders a 12.5 kg cylinder swap, the system auto-matches the nearest online
dealer, the dealer accepts and delivers, the customer tracks it live and pays
(cash / CliQ / Zain Cash / eFAWATEERcom / card). Two apps share one backend:
a **Customer app** and a **Dealer app**.

## About the Design Files
The files in this bundle are **design references created in HTML** — they show the
intended look and behavior. They are NOT production code to copy directly.
The task is to **recreate these designs in a real app codebase** (recommended:
React Native with Expo — see BUILD_PLAN.md) using that environment's established
patterns and libraries.

- `GhazGo App.dc.html` — static hi-fi mockups of all 8 screens (open in a browser)
- `GhazGo Prototype.dc.html` — interactive prototype with working flows and state
- `ios-frame.jsx` — iPhone device frame used for presentation only (not part of the product)

## Fidelity
**High-fidelity.** Colors, typography, spacing, and copy are final design intent.
Recreate the UI faithfully; exact pixel values are listed below.

## Design Tokens
### Colors
| Token | Hex | Use |
|---|---|---|
| Flame amber (primary) | #E07A28 | CTAs, active states, route lines, brand flame |
| Amber pressed | #CF6C1F | Button hover/pressed |
| Amber tint | #FBE9D7 | Selected chips, badges |
| Amber text | #B46220 | Links, secondary buttons, badge text |
| Amber light | #F2A868 | Accents on dark surfaces |
| Deep teal (secondary) | #2A5B66 | Cylinder color, avatars, wallet card (gradient to #1E4650) |
| Success green | #2A7A4B | Delivered states, online toggle, "in stock" |
| Ink | #23201A | Primary text (light mode) |
| Muted | #8A8375 | Secondary text (light mode) |
| Warm paper (bg) | #F6F2EB | Customer app background |
| Card white | #FFFFFF | Cards on light bg |
| Divider | rgba(0,0,0,.07) | Row separators |
| Dealer bg (dark) | #191511 | Dealer app background |
| Dealer card | #221E18 | Cards on dark bg |
| Dealer text | #F4EFE6 | Primary text (dark mode) |
| Dealer muted | #9B9182 | Secondary text (dark mode) |
| Map base light / dark | #EAE4D6 / #211D17 | Map placeholder (replace with real map SDK, styled warm) |

### Typography
- **Sora** (Google Fonts) 600–800: brand name, prices, big numbers, screen titles
- **System font** (SF Pro on iOS): all body text
- Scale: 36–38 brand / 26–28 screen titles / 17 body / 15–16 rows / 12–13 captions / 11 tab labels
- Currency always formatted `JD 7.50` (2 decimals, Sora, weight 700–800)

### Shape & elevation
- Cards: radius 20–24, shadow `0 2–4px 8–16px rgba(35,32,26,.05–.06)`
- Buttons & pills: fully rounded (999px), height 48–56
- Bottom sheets: radius 28 top corners, grabber bar 40×5
- Primary CTA shadow: `0 6px 16px rgba(224,122,40,.35)`
- Dark-mode cards: no shadow, surface color contrast instead

### Brand mark
Teardrop flame: square/rounded container in deep teal #2A5B66 containing an amber
teardrop (border-radius `0 50% 50% 50%`, rotated 45°). Working name "GhazGo" —
replace with final brand.

## Screens — Customer app (light mode)
1. **Login / onboarding** — logo, brand, tagline (EN + AR), phone field with fixed
   +962 prefix, "Send code" primary CTA, terms footnote. → OTP screen: 4 code boxes
   (active box has amber border), numeric keypad; auto-advance on 4th digit.
2. **Home / order** — greeting, address row (amber dot + "Home — Abdoun, Amman"),
   product card (teal cylinder illustration, "Standard cylinder", "Swap & refill ·
   sealed & inspected", price JD 7.50, live dealer availability line with pulsing
   green dot), quantity stepper (1–5), urgent-delivery toggle (+JD 1.00),
   full-width CTA "Order now" with total on the right. Bottom tab bar:
   Home / Orders / Wallet (+ Profile in mockup).
3. **Confirm sheet** (overlay) — line items (cylinders, urgent fee if on, delivery
   fee JD 0.75, total), payment chips (Cash / CliQ / Zain Cash / Card),
   confirm CTA. Slides up 250ms ease-out; tap backdrop to dismiss.
4. **Matching** — centered pulsing flame, "Finding the nearest dealer…", cancel link.
   Auto-advances to tracking after ~3s (real app: when a dealer accepts).
5. **Tracking** — full-bleed map, dashed amber route, truck pin (pulsing) → home pin,
   dark ETA chip at top, bottom sheet with driver card (avatar initials, name,
   dealer + rating + plate chip), call/chat buttons, 4-step progress
   (Matched ✓ → Picked up → On the way (pulsing amber) → Delivered).
6. **Delivered** — green check, order summary, 5-star rating (tappable), Done CTA.
7. **Orders** — active order card (dark, links to tracking, live ETA) + "Earlier"
   history rows with amber-outline "Reorder" buttons (reorder pre-fills confirm sheet).
8. **Wallet** — teal gradient balance card ("GhazGo credit JD 4.50", Top up),
   payment-methods list with monogram icons (JD/CQ/ZC/eF/Visa), tap to set DEFAULT,
   dashed "+ Add payment method".
9. **Dealers nearby** (mockup 1d) — search pill, dealer cards: monogram avatar, name,
   distance · ETA · rating, price right-aligned; FASTEST (amber) / CHEAPEST (teal)
   badges; matched dealer has 2px amber border; offline dealers at 55% opacity.

## Screens — Dealer app (dark mode)
1. **Queue** — header "Al-Salam Gas / You're online" + working online toggle,
   stats card (Today JD earnings · Orders · Rating), **incoming request card**
   (amber 2px border, pulsing shadow, 15s countdown, address, items, customer,
   payout, Decline / Accept buttons), waiting state (dashed card "Listening for
   nearby requests…"), IN PROGRESS list with status chips (ON THE WAY / DELIVERED).
2. **Active delivery** — dark map + route, status chip, bottom sheet with customer,
   address (incl. floor), items + "Collect JD X cash" / "Paid via CliQ",
   call button, green "Mark delivered" CTA (returns to queue, updates earnings).

## Interactions & Behavior (implemented in the prototype — replicate)
- OTP: any 4 digits accepted in prototype; real app verifies via SMS
- Quantity clamps 1–5; total = 7.50×qty + 0.75 delivery + 1.00 if urgent
- Toggles animate 200ms; sheets slide up 250ms; pulsing uses a 2.2s box-shadow loop
- ETA counts down; at 0 → Delivered screen; rating then appends order to history
- Dealer: accept → delivery screen; decline → new request after ~5s;
  mark delivered → earnings/orders increment, job moves to DELIVERED
- All layouts must mirror for Arabic RTL (labels kept short for this reason)

## State Management (frontend)
customer: screen, phone, otpCode, qty, urgent, payMethod, activeOrder,
orderStage (matching|tracking|delivered), eta, rating, orderHistory[]
dealer: online, incomingRequest, requestCountdown, currentJob, completedJobs[],
earningsToday, deliveredCount
See BUILD_PLAN.md for the backend data models these sync with.

## Assets
No external images. Icons are simple inline SVGs (tab icons, truck, phone, chat,
check, chevrons, search). Map is a placeholder — use react-native-maps / Mapbox
with a warm custom style in production. Fonts: Sora from Google Fonts.

## Files
- `GhazGo App.dc.html` — hi-fi mockups (8 screens, labeled 1a–1h)
- `GhazGo Prototype.dc.html` — interactive prototype (customer + dealer modes)
- `ios-frame.jsx` — presentation device frame only
- `BUILD_PLAN.md` — tech stack, backend spec, and step-by-step build roadmap
