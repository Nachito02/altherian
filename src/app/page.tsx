import Link from "next/link";
import { classMap, classProfiles } from "../lib/data/classes";
import { topClassCountsToday } from "../lib/db";

export const revalidate = 300;

function AdPlaceholder() {
  return (
    <div className="game-card rounded-2xl border-dashed p-6 text-sm text-muted">
      Espacio publicitario (AdSense / sponsor)
    </div>
  );
}

export default async function LandingPage() {
  const top = await topClassCountsToday(3);
  const topRows =
    top.length > 0
      ? top
      : classProfiles.slice(0, 3).map((entry, index) => ({ classKey: entry.key, count: 12 - index * 2 }));

  return (
    <main className="game-bg game-grid min-h-screen px-6 py-10 md:px-12">
      <section className="mx-auto max-w-5xl">
        <div className="game-card rounded-3xl p-8 md:p-12">
          <p className="display-title text-sm font-semibold tracking-[0.25em] text-accent">ALTHERIAN</p>
          <h1 className="display-title mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Descubrí tu clase animal en 3 minutos.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Hacé el test, obtené tu clase y compartí un resultado con identidad real: clase + animal + perfil.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/test"
              className="neon-btn display-title rounded-full px-6 py-3 text-sm font-semibold text-foreground transition"
            >
              Empezar test
            </Link>
            <a href="#ranking" className="display-title rounded-full border border-[#35518d] px-6 py-3 text-sm font-semibold">
              Ver top clases hoy
            </a>
          </div>
        </div>
      </section>

      <section id="ranking" className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
        {topRows.map((row, index) => {
          const profile = classMap.get(row.classKey);
          if (!profile) return null;
          return (
            <article key={profile.key} className="game-card rounded-2xl p-5">
              <p className="display-title text-xs tracking-wide text-accent">#{index + 1} Hoy</p>
              <h2 className="display-title mt-2 text-xl font-semibold">{profile.name}</h2>
              <p className="mt-2 text-sm text-muted">{profile.tagline}</p>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#35518d] bg-[#0f1830] px-2.5 py-1 text-sm font-semibold text-foreground">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: profile.color }} />
                {row.count} resultados
              </p>
            </article>
          );
        })}
      </section>

      <section className="mx-auto mt-10 max-w-5xl">
        <AdPlaceholder />
      </section>
    </main>
  );
}
