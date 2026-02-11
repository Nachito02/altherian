import { NextResponse } from "next/server";
import { createShortId } from "../../../lib/id";
import { checkRateLimit } from "../../../lib/rate-limit";
import { saveEvent } from "../../../lib/db";
import type { EventType, StoredEvent } from "../../../lib/types";

const validTypes = new Set<EventType>(["start_test", "finish_test", "share", "view_result"]);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(`events:${ip}`, 80, 60_000)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const payload = (await request.json().catch(() => null)) as {
    type?: string;
    resultId?: string;
    country?: string;
  } | null;

  if (!payload?.type || !validTypes.has(payload.type as EventType)) {
    return NextResponse.json({ error: "invalid_type" }, { status: 400 });
  }

  const event: StoredEvent = {
    _id: createShortId(),
    type: payload.type as EventType,
    resultId: payload.resultId,
    createdAt: new Date(),
    country: payload.country,
    ua: request.headers.get("user-agent") ?? undefined,
  };

  await saveEvent(event);
  return NextResponse.json({ ok: true });
}
