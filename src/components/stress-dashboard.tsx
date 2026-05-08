"use client";

import { useMemo, useState } from "react";
import type { StressSnapshot } from "@/lib/types";

const snapshots: StressSnapshot[] = [
  { heartRate: 84, hrv: 31, stressScore: 71, trend: "elevated" },
  { heartRate: 78, hrv: 38, stressScore: 63, trend: "stable" },
  { heartRate: 72, hrv: 45, stressScore: 47, trend: "improving" }
];

export function StressDashboard() {
  const [index, setIndex] = useState(0);
  const current = snapshots[index];

  const insight = useMemo(() => {
    if (current.stressScore > 65) {
      return "High stress detected. Run 4-7-8 breathing and pause notifications for 10 minutes.";
    }
    if (current.stressScore > 50) {
      return "Moderate stress. Try a 2-minute body scan and hydrate.";
    }
    return "Balanced state. Keep momentum with short mindful breaks every 90 minutes.";
  }, [current.stressScore]);

  return (
    <section className="glass-card rounded-2xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Realtime Stress Monitor</h2>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % snapshots.length)}
          className="rounded-lg border border-red-500/60 bg-red-500/20 px-3 py-1.5 text-sm hover:bg-red-500/30"
        >
          Simulate Next Reading
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Metric label="Heart Rate" value={`${current.heartRate} bpm`} />
        <Metric label="HRV" value={`${current.hrv} ms`} />
        <Metric label="Stress Score" value={`${current.stressScore}/100`} danger={current.stressScore > 65} />
      </div>

      <p className="mt-5 rounded-xl border border-blue-500/25 bg-blue-500/10 p-4 text-sm text-[var(--text-muted)]">
        <span className="font-semibold text-[var(--text)]">AI Insight:</span> {insight}
      </p>
    </section>
  );
}

function Metric({ label, value, danger = false }: { label: string; value: string; danger?: boolean }) {
  return (
    <article className="rounded-xl border border-white/10 bg-[var(--surface-soft)]/80 p-4">
      <p className="text-sm text-[var(--text-muted)]">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${danger ? "text-red-400" : "text-blue-400"}`}>{value}</p>
    </article>
  );
}
