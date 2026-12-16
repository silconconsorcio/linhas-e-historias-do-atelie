import { Link } from "@tanstack/react-router";

import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

const navLink =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

export function SiteHeader() {
  return (
    <header className="border-b border-dashed border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 px-5 py-4 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <BrandMark className="size-10 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-tight font-semibold text-foreground">
              {site.name}
            </span>
            <span className="block truncate text-xs tracking-wide text-muted-foreground uppercase">
              {site.tagline}
            </span>
          </span>
        </Link>
        <Button asChild className="shrink-0 sm:order-3">
          <Link to="/encomendas">Pedir orçamento</Link>
        </Button>
        <nav
          aria-label="Principal"
          className="col-span-2 flex items-center gap-6 sm:order-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:mr-40"
        >
          <Link to="/" activeOptions={{ exact: true }} className={navLink}>
            Blog
          </Link>
          <Link to="/sobre" className={navLink}>
            Sobre o ateliê
          </Link>
          <Link to="/encomendas" className={navLink}>
            Encomendas
          </Link>
        </nav>
      </div>
    </header>
  );
}
