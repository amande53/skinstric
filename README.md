# Skinstric

A web app that takes a photo and shows an A.I.'s predictions for race, age, and sex. If the A.I. gets something wrong, you can pick the right answer.

I built this as part of a virtual internship, working from a Figma design and an example site.

**Live site:** [skinstric-chi.vercel.app](https://skinstric-chi.vercel.app)

![Skinstric landing page](docs/landing.jpg)

![Demographics page with the A.I.'s predictions](docs/demographics.jpg)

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

## The hardest part

Adding the live camera. I had never done it before, and honestly, I didn't know how it worked. I got through it one small step at a time: turn the camera on, show the video, take a picture, then send it to the A.I.

## What I learned

I learned how to use one input for more than one question. The form asks for your name and then your city, but it's the same input both times. It just changes based on which step you're on.

## What I'd do differently

I'd build the phone layout alongside the desktop one. I finished desktop first, so I had to go back through every page to make it fit smaller screens.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The camera works on `localhost` or a secure `https` address.
