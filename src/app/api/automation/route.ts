import { NextRequest, NextResponse } from "next/server";

type AutomationPayload = {
  userId: string;
  stressScore: number;
  hrv: number;
  heartRate: number;
};

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<AutomationPayload>;

  if (!body.userId || body.stressScore == null || body.hrv == null || body.heartRate == null) {
    return NextResponse.json({ error: "Missing required telemetry fields." }, { status: 400 });
  }

  const shouldTriggerAlert = body.stressScore >= 70;

  const automation = {
    event: "stress.telemetry.received",
    triggerAlert: shouldTriggerAlert,
    nextActions: shouldTriggerAlert
      ? ["send_push_notification", "open_breathing_exercise", "log_incident"]
      : ["log_telemetry_only"]
  };

  return NextResponse.json({ ok: true, automation });
}
