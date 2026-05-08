# StressWatch AI

Modern StressWatch-style app built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Attractive responsive UI with black, blue, and red palette
- Dark and light mode toggle
- Realtime stress dashboard (heart rate, HRV, stress score simulation)
- AI chatbot endpoint for CBT-style micro coaching
- Automation webhook endpoint for alert workflows

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- REST API routes for chatbot and automation integration

## Run locally

1. Install Node.js with `npm` available on PATH.
2. Install dependencies:

```bash
npm install
```

3. Start dev server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Automation endpoint example

`POST /api/automation`

```json
{
  "userId": "u_123",
  "stressScore": 78,
  "hrv": 24,
  "heartRate": 96
}
```

When stress score is high, the endpoint returns suggested automated actions (notification, breathing exercise, incident log).
