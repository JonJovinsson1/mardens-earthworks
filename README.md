# Mardens Earthworks — Website

Simple, fast, static website for **Mardens Earthworks** (servicing Perth to Lancelin, WA). Zero frameworks or build step required.

## Files

- `index.html` — Single-page layout (hero, services, equipment, recent work gallery, Perth–Lancelin service corridor, how it works, quote form).
- `styles.css` — Responsive mobile-first styles using `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono`.
- `script.js` — Mobile nav toggle, quote form validation, and `mailto:` / `sms:` / clipboard quote builder.
- `images/` — GenAI brand mark and placeholder trade photography ready to swap for real photos.

## Photo Shot List for Jimmy

All 5 site photo slots are currently filled with realistic WA example shots so Jimmy can see the exact framing needed. Send landscape (horizontal) daylight phone photos to swap each one:

1. `images/hero-earthworks.jpg` — **Hero Banner**: Wide shot of the Bobcat/excavator working on a clean block or pad (sunlight, good space around the machine).
2. `images/excavator-1-8t.jpg` — **1.8t Mini Excavator (`Our Gear`)**: Side/rear-three-quarter shot of his 1.8t excavator in a backyard or tight side-access job.
3. `images/bobcat-huski-6.jpg` — **Toyota Huski 6 Bobcat (`Our Gear`)**: Front three-quarter shot of his Huski 6 scooping sand/roadbase or prepping a pad/driveway.
4. `images/work-footings.jpg` — **Footings (`Recent Work`)**: Freshly dug, clean straight footing trenches with string lines or pegs before pour.
5. `images/work-site-clean.jpg` — **Site Clean (`Recent Work`)**: Finished, freshly cleared and levelled sand block/backyard ready for handover.

*(Logo icon is `images/mardens-logo.jpg` — can be kept or swapped if he already has a business logo.)*

## Notes & Assumptions From Your Brief

The following wording from the notes was interpreted for clarity — please confirm before going live for customers:

1. `Escavator 1.8` → **1.8t Mini Excavator**
2. `Bobcat - husky 6` → **Toyota Huski 6 Skid Steer (Bobcat)**
3. `formwork for converters` → **Formwork for Concreters** (sub-base prep, boxing-ready pads, and trims for driveways, slabs, and paths)

## Placeholders to Swap Before Publishing

Search and replace these placeholders in `index.html` and `script.js`:

- **Phone number**: `0400 000 000` / `+61400000000` (in `index.html` and `BUSINESS_PHONE_E164` in `script.js`)
- **Email address**: `quotes@mardensearthworks.com.au` (in `index.html` and `BUSINESS_EMAIL` in `script.js`)
- **ABN**: `ABN: 00 000 000 000` (in `index.html` footer)
- **Operating hours**: `Mon–Sat · Early starts available` (in `index.html` contact card)

## Preview Locally

```bash
cd /Users/jonjovinsson/.gemini/antigravity/scratch/mardens-earthworks
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
