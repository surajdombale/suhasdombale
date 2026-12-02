# Suhas Dombale, psychologist & therapist

One-page website: about, areas of work, qualifications, client reviews and a booking / enquiry form
that sends the message to WhatsApp. Static Next.js site (App Router, `output: 'export'`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build
```bash
npm run build      # outputs to ./out
```

## Content
Everything is in `site.config.js`. Fields marked `TODO` are placeholders.
- Photos: put files in `public/photos/` and set `photos.portrait` / `photos.work` to the file names.
- Qualifications and reviews: while the lists are empty, dashed placeholder cards are shown.
  Only add real qualifications, and only reviews shared with the client's consent (initials only).
- Contact: fill `phone`, `whatsapp`, `email`; the buttons and the form start working straight away.
- When approved: set `previewBanner` to `''` and remove `robots` (noindex) in `app/layout.js`.

## Deploy (GitHub Pages)
Push to `main`, then set Settings > Pages > Source to **GitHub Actions**.
