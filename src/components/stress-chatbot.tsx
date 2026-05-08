"use client";

import { FormEvent, useState } from "react";
import type { ChatMessage } from "@/lib/types";

const initialMessage: ChatMessage = {
  role: "assistant",
  content: "I am your StressWatch AI coach. Share how you feel and I will suggest a CBT micro-action."
};

export function StressChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const onSend = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed })
      });

      const data = (await response.json()) as { reply: string };
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I could not connect right now. Try a 60-second breathing reset and send again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass-card rounded-2xl p-6">
      <h2 className="mb-4 text-xl font-semibold">AI Stress Coach</h2>
      <div className="mb-4 max-h-72 space-y-3 overflow-y-auto pr-1">
        {messages.map((message, idx) => (
          <div
            key={`${message.role}-${idx}`}
            className={`rounded-xl p-3 text-sm ${
              message.role === "assistant"
                ? "border border-blue-500/30 bg-blue-500/10"
                : "border border-red-500/30 bg-red-500/10"
            }`}
          >
            <p className="mb-1 text-xs uppercase tracking-wide text-[var(--text-muted)]">{message.role}</p>
            <p>{message.content}</p>
          </div>
        ))}
      </div>

      <form onSubmit={onSend} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I feel overwhelmed before meetings..."
          className="w-full rounded-xl border border-blue-600/40 bg-black/20 px-4 py-2 text-sm outline-none ring-0 focus:border-blue-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:opacity-60"
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </form>
    </section>
  );
}
