import Image from "next/image";
import { classProfiles } from "../../lib/data/classes";

const animals = classProfiles.flatMap((profile) =>
  profile.animals.map((animal) => ({
    ...animal,
    classKey: profile.key,
    className: profile.name,
  })),
);

export default function AnimalsPage() {
  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <h1 className="display-title text-3xl font-bold md:text-4xl">Todos Los Animales</h1>
        <p className="mt-3 max-w-3xl text-base text-muted">
          Galería completa de animales con su clase asociada y descripción.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {animals.map((animal) => (
            <article key={animal.key} className="game-card rounded-2xl p-4">
              <div className="overflow-hidden rounded-xl border border-[#35518d] bg-[#0b1429]">
                <Image
                  src={animal.imagePath}
                  alt={animal.name}
                  width={720}
                  height={720}
                  className="h-52 w-full object-contain"
                />
              </div>
              <h2 className="display-title mt-3 text-lg font-semibold">{animal.name}</h2>
              <p className="mt-1 text-xs uppercase tracking-wide text-accent">{animal.className}</p>
              <p className="mt-2 text-sm text-muted">{animal.blurb}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
