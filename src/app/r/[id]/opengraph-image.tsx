import { ImageResponse } from "next/og";
import { classMap } from "../../../lib/data/classes";
import { findResultById } from "../../../lib/db";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpenGraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await findResultById(id);
  const classProfile = result ? classMap.get(result.classKey) : null;
  const animal = classProfile?.animals.find((entry) => entry.key === result?.animalKey);

  const className = classProfile?.name ?? "ALTHERIAN";
  const animalName = animal?.name ?? "Resultado";
  const emoji = animal?.emoji ?? "🧭";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          color: "#1e1913",
          background:
            "radial-gradient(circle at 18% 15%, #d9b48f 0%, transparent 40%), radial-gradient(circle at 82% 0%, #a6c2b2 0%, transparent 35%), #f6f1e7",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "2px solid #d8c9b4",
            borderRadius: "28px",
            background: "#fffaf2",
            padding: "44px",
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 3, textTransform: "uppercase", color: "#3d6b53" }}>
            ALTHERIAN
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1 }}>{className}</div>
            <div style={{ fontSize: 42 }}>
              {emoji} {animalName}
            </div>
          </div>
          <div style={{ fontSize: 26, color: "#726657" }}>therianclass.app</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
