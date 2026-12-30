"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { navDock, navPrimary } from "../brand";
import { HeaderMenu } from "./header-menu";
import { HeaderSearch } from "./header-search";
import { HeaderTripLink } from "./header-trip-link";
import { PlaneMark } from "./plane-mark";
import { SiteFooter } from "./site-footer";

function current(pathname: string, href: string, query = "") {
  const [path, filters] = href.split("?");
  if (filters) {
    const required = new URLSearchParams(filters).get("category");
    const categories = new URLSearchParams(query).getAll("category").flatMap(value => value.split(","));
    return pathname === path && required !== null && categories.includes(required);
  }
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

function NavLinks({ pathname, query = "", dock = false }: { pathname: string; query?: string; dock?: boolean }) {
  const items = dock ? navDock : navPrimary;
  return items.map(([label, href]) => {
    const active = current(pathname, href, query);
    return (
      <Link key={href} href={href} aria-current={active ? "page" : undefined}
        className={dock ? "mobile-dock-action" :
          `whitespace-nowrap text-[12px] tracking-wide hover:text-oxide ${active ? "font-semibold text-oxide" : "text-ink/85"}`}>
        {label}
      </Link>
    );
  });
}

function ActiveNavLinks({ dock = false }: { dock?: boolean }) {
  const pathname = usePathname();
  const search = useSearchParams();
  return <NavLinks pathname={pathname} query={search.toString()} dock={dock} />;
}

export function SiteChrome({ children, support }: { children: ReactNode; support: ReactNode }) {

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-md max-lg:pt-[env(safe-area-inset-top,0px)] max-lg:pl-[env(safe-area-inset-left,0px)] max-lg:pr-[env(safe-area-inset-right,0px)]">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2 text-ink">
            <PlaneMark className="h-6 w-6 lg:h-8 lg:w-8" />
            <span className="font-display text-[1.05rem] leading-none tracking-tight">
              dirtydecember
              <span className="text-gold">.info</span>
            </span>
          </Link>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-3 lg:justify-between lg:gap-4">
            <HeaderSearch />
            <div className="flex shrink-0 items-center gap-3">
              <Suspense fallback={null}><HeaderMenu /></Suspense>
              <nav aria-label="Pages" className="hidden min-w-0 items-center gap-5 lg:flex">
                <span className="sr-only">Directory</span>
                <Suspense fallback={<NavLinks pathname="" />}><ActiveNavLinks /></Suspense>
                <HeaderTripLink />
              </nav>
            </div>
          </div>
        </div>
        <div className="hidden h-0.5 bg-oxide lg:block" />
      </header>
      <div className="mobile-scroll lg:contents">
      {children}
      <SiteFooter />
      </div>
      <div className="mobile-dock">
        <nav aria-label="Mobile pages" className="contents lg:hidden">
          <Suspense fallback={<NavLinks pathname="" dock />}><ActiveNavLinks dock /></Suspense>
        </nav>
        {support}
      </div>
      <noscript>
        <p className="mx-auto max-w-6xl px-5 pb-10 text-sm leading-6 text-muted md:px-8">
          This directory loads events, places, flight searches, and the map from
          this site. JavaScript is required to read those lists.
        </p>
      </noscript>
    </>
  );
}
