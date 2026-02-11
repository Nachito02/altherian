import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { classMap } from "../../../lib/data/classes";

export default async function ClassDetailPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const profile = classMap.get(key);
  if (!profile) notFound();

  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <Link href="/clases" className="display-title text-xs font-semibold text-accent hover:underline">
          ← Volver a clases
        </Link>

        <article className="game-card mt-4 rounded-2xl p-6">
          <h1 className="display-title text-3xl font-bold md:text-4xl">{profile.name}</h1>
          <p className="mt-2 text-sm text-muted">{profile.tagline}</p>
          <p className="mt-4 max-w-4xl text-sm text-muted">{profile.description}</p>
        </article>

        <h2 className="display-title mt-8 text-2xl font-semibold">Animales de esta clase</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {profile.animals.map((animal) => (
            <article key={animal.key} className="game-card rounded-2xl p-4">
              <div className="overflow-hidden rounded-xl border border-[#35518d] bg-[#0b1429]">
                <Image
                  src={animal.imagePath}
                  alt={animal.name}
                  width={640}
                  height={640}
                  className="h-52 w-full object-contain"
                />
              </div>
              <h3 className="display-title mt-3 text-lg font-semibold">{animal.name}</h3>
              <p className="mt-1 text-sm text-muted">{animal.blurb}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
