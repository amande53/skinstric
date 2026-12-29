# Skinstric

A web app that takes a photo and shows an A.I.'s predictions for race, age, and sex. If the A.I. gets something wrong, you can pick the right answer.

I built this as part of a virtual internship, working from a Figma design and an example site.

**Live site:** [skinstric-chi.vercel.app](https://skinstric-chi.vercel.app)

## Features

- Name and location form with validation
- Photo upload with a preview, a loading screen, and success and error messages
- Selfie camera with retake, and a message if the camera is blocked
- Demographics page with confidence scores and an animated circle
- Predictions users can correct
- Phone, tablet, and desktop layouts
- Page and hover animations

## Built with

- Next.js and React
- TypeScript
- Tailwind CSS
- GSAP

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The camera works on `localhost` or a secure `https` address.
