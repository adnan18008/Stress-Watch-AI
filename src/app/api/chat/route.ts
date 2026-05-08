import { NextRequest, NextResponse } from "next/server";

function generateCoachReply(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("panic") || text.includes("anxious")) {
    return "You are safe right now. Try 5-4-3-2-1 grounding: name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.";
  }

  if (text.includes("work") || text.includes("deadline")) {
    return "Use the CBT reframing prompt: What is one fact, one fear, and one helpful action? Then commit to a 15-minute focused sprint.";
  }

  if (text.includes("sleep") || text.includes("tired")) {
    return "Lower cognitive load tonight: write a quick brain dump, dim lights, and do 4 minutes of slow breathing before bed.";
  }

  return "Thank you for sharing. Take one slow inhale for 4 counts, exhale for 6 counts, then choose one tiny next step you can complete in 2 minutes.";
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as { message?: string };
  const message = body.message?.trim() ?? "";

  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  const reply = generateCoachReply(message);
  return NextResponse.json({ reply });
}
