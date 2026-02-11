import Link from "next/link";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/clases", label: "clases" },
  { href: "/animales", label: "Animales" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#203458] bg-[#070d1bdd]/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="display-title text-sm font-semibold tracking-[0.2em] text-accent">
          ALTHERIAN
        </Link>
        <div className="flex items-center gap-2 md:gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="display-title rounded-full border border-[#35518d] px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-[#00e5ff] hover:bg-[#132346] md:text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
