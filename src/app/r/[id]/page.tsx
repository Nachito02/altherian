import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { classMap } from "../../../lib/data/classes";
import { findResultById } from "../../../lib/db";
import { ResultActions } from "../../../components/result-actions";

type Props = {
  params: Promise<{ id: string }>;
};

function AdPlaceholder() {
  return (
    <div className="game-card rounded-2xl border-dashed p-5 text-sm text-muted">
      Bloque de anuncio (resultado)
    </div>
  );
}

async function loadResult(id: string) {
  const result = await findResultById(id);
  if (!result) return null;

  const classProfile = classMap.get(result.classKey);
  if (!classProfile) return null;

  const animal = classProfile.animals.find((entry) => entry.key === result.animalKey);
  if (!animal) return null;

  return { result, classProfile, animal };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const data = await loadResult(id);

  if (!data) {
    return { title: "Resultado no encontrado | ALTHERIAN" };
  }

  return {
    title: `${data.classProfile.name} · ${data.animal.name} | ALTHERIAN`,
    description: data.classProfile.description,
  };
}

export default async function ResultPage({ params }: Props) {
  const { id } = await params;
  const data = await loadResult(id);
  if (!data) notFound();

  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10">
      <section className="game-card mx-auto max-w-3xl rounded-3xl p-7 md:p-10">
        <p className="display-title text-xs font-semibold tracking-[0.25em] text-accent">Tu resultado</p>
        <h1 className="display-title mt-3 text-3xl font-bold md:text-4xl">{data.classProfile.name}</h1>
        <p
          className="mt-3 inline-flex rounded-full border px-3 py-1 text-sm font-semibold text-foreground"
          style={{
            borderColor: data.classProfile.color,
            backgroundColor: `${data.classProfile.color}22`,
            boxShadow: `0 0 16px ${data.classProfile.color}33`,
          }}
        >
          {data.classProfile.tagline}
        </p>
        <div className="mt-6 rounded-2xl border border-[#274271] bg-[#0f1830] p-5">
          <p className="display-title text-sm tracking-wide text-muted">Animal guía</p>
          <p className="display-title mt-2 text-2xl  font-semibold">{data.animal.name}</p>
          <div className="mt-3 overflow-hidden rounded-xl border border-[#35518d] bg-[#0b1429]">
            <Image
              src={data.animal.imagePath}
              alt={data.animal.name}
              width={960}
              height={540}
              className="h-auto w-full object-contain"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
          <p className="mt-2 text-sm text-muted">{data.animal.blurb}</p>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">{data.classProfile.description}</p>

        <section className="mt-7">
          <AdPlaceholder />
        </section>

        <ResultActions id={id} className={data.classProfile.name} animalName={data.animal.name} />

        <Link
          href="/test"
          className="display-title mt-3 block w-full rounded-full border border-[#35518d] px-5 py-3 text-center text-sm font-semibold"
        >
          Hacer de nuevo
        </Link>
      </section>
    </main>
  );
}
