import { Link } from "@tanstack/react-router";

import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-1 text-sm opacity-80">{site.tagline}</p>
        </div>
        <div className="text-sm leading-relaxed">
          <p className="font-bold tracking-wide uppercase opacity-70">Atendimento</p>
          <p className="mt-3">{site.address}</p>
          <p>{site.hours}</p>
          <p>
            WhatsApp:{" "}
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              {site.whatsappLabel}
            </a>
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2 text-sm">
          <p className="font-bold tracking-wide uppercase opacity-70">Navegar</p>
          <Link to="/" className="mt-1 underline-offset-4 hover:underline">
            Blog
          </Link>
          <Link to="/sobre" className="underline-offset-4 hover:underline">
            Sobre o ateliê
          </Link>
          <Link to="/encomendas" className="underline-offset-4 hover:underline">
            Encomendas e orçamentos
          </Link>
        </nav>
      </div>
      <div className="page flex items-center justify-between border-t border-ink-foreground/15 py-5 text-xs opacity-70">
        <p>© 2026 {site.name}</p>
        <p>Página criada por Copilot</p>
      </div>
    </footer>
  );
}
