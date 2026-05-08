import { StressChatbot } from "@/components/stress-chatbot";
import { StressDashboard } from "@/components/stress-dashboard";
import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  "Realtime HR + HRV stress scoring",
  "AI guidance with CBT micro-interventions",
  "Automation-ready API for alerts and workflows",
  "Dark/Light themes with black-blue-red design system"
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <header className="mb-8 glass-card rounded-2xl p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Build a StressWatch Clone — AI Stress Monitor</h1>
          <ThemeToggle />
        </div>
        <p className="max-w-3xl text-[var(--text-muted)]">
          Track stress levels in real-time using heart rate and HRV data, with AI-powered insights and CBT-based relief exercises.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {features.map((item) => (
            <span key={item} className="rounded-full border border-blue-500/30 bg-blue-600/10 px-3 py-1 text-xs">
              {item}
            </span>
          ))}
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <StressDashboard />
        <StressChatbot />
      </div>

      <footer className="mt-8 rounded-xl border border-white/10 bg-black/20 p-4 text-xs text-[var(--text-muted)]">
        API endpoints: <code>/api/chat</code> and <code>/api/automation</code>. Connect wearables and notification services for full production flow.
      </footer>
    </main>
  );
}
