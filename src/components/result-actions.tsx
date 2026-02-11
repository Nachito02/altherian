"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  id: string;
  className: string;
  animalName: string;
};

export function ResultActions({ id, className, animalName }: Props) {
  const [copied, setCopied] = useState(false);
  const sharePath = `/r/${id}`;
  const shareText = useMemo(
    () => `Soy ${className} (${animalName}) en ALTHERIAN. Descubrí la tuya:`,
    [animalName, className],
  );

  const getShareUrl = () => {
    if (typeof window === "undefined") return sharePath;
    return `${window.location.origin}${sharePath}`;
  };

  useEffect(() => {
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "view_result", resultId: id }),
    }).catch(() => undefined);
  }, [id]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(`${shareText} ${getShareUrl()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "share", resultId: id }),
      });
    } catch {
      // noop
    }
  }

  async function onNativeShare() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Mi ALTHERIAN",
          text: shareText,
          url: getShareUrl(),
        });
        await fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "share", resultId: id }),
        });
      } else {
        await onCopy();
      }
    } catch {
      // noop
    }
  }

  return (
    <div className="mt-8 space-y-3">
      <button
        type="button"
        onClick={() => void onNativeShare()}
        className="neon-btn display-title w-full rounded-full px-5 py-3 text-sm font-semibold text-foreground"
      >
        Compartir resultado
      </button>
      <button
        type="button"
        onClick={() => void onCopy()}
        className="display-title w-full rounded-full border border-[#35518d] px-5 py-3 text-sm font-semibold"
      >
        {copied ? "Copiado" : "Copiar texto + link para TikTok/IG"}
      </button>
    </div>
  );
}
