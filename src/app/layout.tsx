import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "StressWatch AI",
  description: "Realtime stress monitoring with AI-guided CBT relief exercises."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
