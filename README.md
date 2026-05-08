# StressWatch AI

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-2563EB?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![AI Wellness](https://img.shields.io/badge/AI_Wellness-ef4444?style=for-the-badge)

StressWatch AI is a modern stress-monitoring dashboard that combines wearable-style telemetry, CBT-inspired micro coaching, and automation-ready API routes. It is built as a polished Next.js app with a dark/light interface and a focused black, blue, and red visual system.

## Preview

```
Heart Rate      HRV          Stress Score
84 bpm          31 ms        71/100

AI Insight: High stress detected. Run 4-7-8 breathing and pause notifications for 10 minutes.
```

## What It Does

| Area | Details |
| --- | --- |
| Live monitor | Simulated heart rate, HRV, stress score, and trend states |
| AI coach | CBT-style replies for panic, anxiety, deadlines, sleep, and everyday overwhelm |
| Automation | `POST /api/automation` returns workflow actions when stress is high |
| Theme system | Dark and light mode using CSS variables |
| App stack | Next.js App Router, TypeScript, React, and Tailwind CSS |

## Repository Highlights

- Clean, responsive dashboard for stress signals.
- Interactive AI coach with a local API endpoint.
- Automation webhook ready for wearable, notification, or logging integrations.
- AI worklog folder included for transparent project documentation.
- Lightweight codebase that is easy to extend for real sensors or model APIs.

## Project Structure

```text
.
├── ai-logs/
│   ├── README.md
│   └── prompt-response-template.md
├── scripts/
│   └── ai-log-capture.sh
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── automation/route.ts
│   │   │   └── chat/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   └── lib/
└── package.json
```

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
```

## API Examples

### AI Stress Coach

`POST /api/chat`

```json
{
  "message": "I feel anxious before my deadline"
}
```

### Automation Webhook

`POST /api/automation`

```json
{
  "userId": "u_123",
  "stressScore": 78,
  "hrv": 24,
  "heartRate": 96
}
```

When the stress score is high, the endpoint returns suggested automated actions such as a push notification, breathing exercise, and incident log.

## AI Logs

This repository includes an `/ai-logs` folder for prompt and response history. Use the provided template when saving AI sessions:

```md
## Prompt
What prompt you typed to the AI - as specific as possible.

## Response
The full response the AI gave you.
```

You can also record a terminal session with:

```bash
bash scripts/ai-log-capture.sh ai-logs/my-session.txt
```

## Next Ideas

- Connect a real wearable API for HR and HRV.
- Replace the local coach reply generator with a production AI provider.
- Store stress events in a database for trends and history.
- Add notification providers such as email, Slack, or mobile push.

## License

Use this project for learning, portfolio work, and experimentation.
