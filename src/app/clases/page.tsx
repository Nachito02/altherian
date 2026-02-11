import Image from "next/image";
import Link from "next/link";
import { classProfiles } from "../../lib/data/classes";

export default function ClassesPage() {
  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <h1 className="display-title text-3xl font-bold md:text-4xl">Todas Las Clases</h1>
        <p className="mt-3 max-w-3xl text-base text-muted">
          Explorá todas las clases disponibles y entrá a cada una para ver sus animales asociados.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {classProfiles.map((profile) => (
            <article key={profile.key} className="game-card rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 overflow-hidden rounded-lg border border-[#35518d] bg-[#0c1630]">
                  <Image
                    src={profile.imagePath}
                    alt={profile.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="display-title text-xl font-semibold">{profile.name}</h2>
                  <p className="text-sm text-muted">{profile.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted">{profile.description}</p>
              <Link
                href={`/clases/${profile.key}`}
                className="display-title mt-5 inline-flex rounded-full border border-[#35518d] px-4 py-2 text-xs font-semibold hover:border-[#00e5ff]"
              >
                Ver animales
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
