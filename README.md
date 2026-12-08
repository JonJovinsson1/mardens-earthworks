# Mardens Earthworks — Website

Simple, fast, static website for **Mardens Earthworks** (servicing Perth to Lancelin, WA). Zero frameworks or build step required.

## Files

- `index.html` — Single-page layout (hero, services, equipment, Perth–Lancelin service corridor, how it works, quote form).
- `styles.css` — Responsive mobile-first styles and CSS custom properties.
- `script.js` — Mobile nav toggle, quote form validation, and `mailto:` / `sms:` / clipboard quote builder.
- `images/hero-earthworks.jpg` — Generated hero photograph of a compact skid steer grading a coastal WA sandy site. (The two cards under **Our Gear** use matching technical SVG illustrations that can easily be swapped for real photos of his 1.8t excavator and Huski 6 when ready.)

## Notes & Assumptions From Your Brief

The following wording from the notes was interpreted for clarity — please confirm with your mate before going live:

1. `Escavator 1.8` → **1.8t Mini Excavator**
2. `Bobcat - husky 6` → **Toyota Huski 6 Skid Steer (Bobcat)**
3. `formwork for converters` → **Formwork for Concreters** (sub-base prep, boxing-ready pads, and trims for driveways, slabs, and paths)

## Placeholders to Swap Before Publishing

Search and replace these placeholders in `index.html` and `script.js`:

- **Phone number**: `0400 000 000` / `+61400000000` (in `index.html` and `BUSINESS_PHONE_E164` in `script.js`)
- **Email address**: `quotes@mardensearthworks.com.au` (in `index.html` and `BUSINESS_EMAIL` in `script.js`)
- **ABN**: `ABN: 00 000 000 000` (in `index.html` footer)
- **Operating hours**: `Mon–Sat · Early starts available` (in `index.html` contact card)
- **Photos**: Swap the generated images in `images/` with real photos of his 1.8t excavator, Toyota Huski 6, and recent local jobs when ready.

## Preview Locally

```bash
cd /Users/jonjovinsson/.gemini/antigravity/scratch/mardens-earthworks
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying

Because it is plain HTML, CSS, and JS, you can upload the whole folder directly to Cloudflare Pages, Netlify, or any static web host.
