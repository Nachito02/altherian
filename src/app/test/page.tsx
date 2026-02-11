"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "../../lib/data/questions";

type SubmitState = "idle" | "loading" | "error";

export default function TestPage() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const router = useRouter();

  const current = questions[index];
  const progress = useMemo(() => Math.round((index / questions.length) * 100), [index]);
  const isLast = index === questions.length - 1;

  async function track(type: "start_test" | "finish_test") {
    try {
      await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
    } catch {
      // Tracking is non-blocking.
    }
  }

  async function onSelect(optionIndex: number) {
    const nextAnswers = [...answers];
    nextAnswers[index] = optionIndex;
    setAnswers(nextAnswers);

    if (index === 0) {
      void track("start_test");
    }

    if (!isLast) {
      setIndex(index + 1);
      return;
    }

    setSubmitState("loading");
    try {
      const response = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: nextAnswers }),
      });

      if (!response.ok) {
        setSubmitState("error");
        return;
      }

      const body = (await response.json()) as { id: string };
      void track("finish_test");
      router.push(`/r/${body.id}`);
    } catch {
      setSubmitState("error");
    }
  }

  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10">
      <section className="game-card mx-auto max-w-3xl rounded-3xl p-6 md:p-10">
        <p className="display-title text-xs font-semibold tracking-[0.25em] text-accent">Test Therian</p>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#152447]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00e5ff] via-[#41f8c8] to-[#ff2ea6] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          Pregunta {index + 1} de {questions.length}
        </p>
        <h1 className="display-title mt-6 text-2xl font-semibold md:text-3xl">{current.prompt}</h1>

        <div className="mt-6 grid gap-3">
          {current.options.map((option, optionIndex) => (
            <button
              key={option.label}
              type="button"
              onClick={() => void onSelect(optionIndex)}
              disabled={submitState === "loading"}
              className="rounded-2xl border border-[#26406f] bg-[#0f1830] px-4 py-4 text-left text-sm transition hover:border-[#00e5ff] hover:bg-[#162543] disabled:opacity-60"
            >
              {option.label}
            </button>
          ))}
        </div>

        {submitState === "error" && (
          <p className="mt-5 text-sm font-medium text-[#8b2f2f]">
            No se pudo guardar tu resultado. Probá de nuevo en unos segundos.
          </p>
        )}
      </section>
    </main>
  );
}
