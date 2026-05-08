export type ThemeMode = "dark" | "light";

export type StressSnapshot = {
  heartRate: number;
  hrv: number;
  stressScore: number;
  trend: "improving" | "stable" | "elevated";
};

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};
