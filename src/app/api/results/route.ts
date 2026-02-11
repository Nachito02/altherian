import { NextResponse } from "next/server";
import { createShortId } from "../../../lib/id";
import { checkRateLimit } from "../../../lib/rate-limit";
import { questions } from "../../../lib/data/questions";
import { resolveResult } from "../../../lib/scoring";
import { saveResult } from "../../../lib/db";
import type { StoredResult } from "../../../lib/types";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(`results:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  const payload = (await request.json().catch(() => null)) as { answers?: unknown } | null;
  const answers = Array.isArray(payload?.answers) ? payload.answers : null;

  if (!answers || answers.length !== questions.length || !answers.every((value) => Number.isInteger(value))) {
    return NextResponse.json({ error: "invalid_answers" }, { status: 400 });
  }

  const normalized = answers as number[];
  const hasOutOfRangeAnswer = normalized.some((answer, index) => {
    const optionsLength = questions[index]?.options.length ?? 0;
    return answer < 0 || answer >= optionsLength;
  });

  if (hasOutOfRangeAnswer) {
    return NextResponse.json({ error: "invalid_answers" }, { status: 400 });
  }

  const resolved = resolveResult(normalized);
  const stored: StoredResult = {
    _id: createShortId(),
    createdAt: new Date(),
    answers: normalized,
    classKey: resolved.classProfile.key,
    animalKey: resolved.animal.key,
    scoreBreakdown: resolved.scoreBreakdown,
  };

  await saveResult(stored);
  return NextResponse.json({ id: stored._id });
}
