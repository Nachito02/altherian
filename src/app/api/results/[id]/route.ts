import { NextResponse } from "next/server";
import { classMap } from "../../../../lib/data/classes";
import { findResultById } from "../../../../lib/db";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const result = await findResultById(id);

  if (!result) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const classProfile = classMap.get(result.classKey);
  const animal = classProfile?.animals.find((entry) => entry.key === result.animalKey);

  return NextResponse.json({
    id: result._id,
    createdAt: result.createdAt,
    classKey: result.classKey,
    animalKey: result.animalKey,
    scoreBreakdown: result.scoreBreakdown,
    classProfile,
    animal,
  });
}
