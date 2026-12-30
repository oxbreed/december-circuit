import Link from "next/link";
import type { ReactNode } from "react";
import {
  lagosCalculatorPath,
  lagosGuideIndex,
  lagosHubPath,
  PRICE_BANDS_CHECKED,
} from "../lagos-guides";
import { lagosNeighbourhoods } from "../lagos-neighbourhoods";
import { quietDisclosure } from "../quiet-disclosure";
import { Breadcrumbs } from "./breadcrumbs";

export const lagosLink =
  "underline decoration-ink/30 underline-offset-4 hover:text-oxide";

export function LagosGuideNav({ currentPath }: { currentPath?: string }) {
  const pills = [
    { href: lagosHubPath, label: "Lagos hub" },
    ...lagosNeighbourhoods.map((item) => ({ href: item.path, label: item.name })),
    ...lagosGuideIndex.map((guide) => ({ href: guide.path, label: guide.kicker })),
    { href: "/guides/lagos-december-2026", label: "December" },
    { href: "/events?city=Lagos", label: "Events" },
  ];
  return (
    <nav
      aria-label="Year-round Lagos guides"
      className="chip-row -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
    >
      {pills.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={currentPath === item.href ? "page" : undefined}
          className="chip inline-flex min-h-10 shrink-0 items-center"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function LagosGuideShell({
  breadcrumbs,
  kicker,
  title,
  lede,
  currentPath,
  children,
}: {
  breadcrumbs: { name: string; href?: string }[];
  kicker: string;
  title: ReactNode;
  lede: ReactNode;
  currentPath?: string;
  children: ReactNode;
}) {
  return (
    <main
      id="top"
      className="mx-auto w-full max-w-6xl px-5 pb-28 pt-24 md:px-8 md:pt-28 lg:pb-16"
    >
      <Breadcrumbs items={breadcrumbs} />
      <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-lagoon">{kicker}</p>
      <h1 className="mt-3 max-w-4xl font-display text-[2.5rem] leading-[1.04] tracking-tight md:text-6xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{lede}</p>
      <LagosGuideNav currentPath={currentPath} />
      {children}
      <p className="mt-12 max-w-2xl text-sm leading-7 text-muted">
        {quietDisclosure}{" "}
        <Link href="/disclosure" className={lagosLink}>
          Disclosure
        </Link>
      </p>
    </main>
  );
}

export function PriceBandNote() {
  return (
    <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
      Price bands are planning ranges checked on {PRICE_BANDS_CHECKED}. They are not live
      menus, gate fees or hotel quotes. Confirm the current rate with the venue before you
      travel.{" "}
      <Link href={lagosCalculatorPath} className={lagosLink}>
        Open the budget calculator
      </Link>
      .
    </p>
  );
}

export function LagosFaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <section id="faq" className="mt-14 border-t border-ink/10 pt-10">
      <h2 className="font-display text-3xl tracking-tight">FAQ</h2>
      <dl className="mt-6 grid gap-6">
        {items.map((item) => (
          <div key={item.question} className="border border-ink/15 bg-chart px-5 py-5">
            <dt className="font-display text-2xl leading-tight tracking-tight">{item.question}</dt>
            <dd className="mt-2 text-sm leading-7 text-muted">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function ComparisonTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-6 overflow-x-auto border border-ink/15 bg-chart">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6">
        <caption className="border-b border-ink/10 px-4 py-3 text-left font-display text-xl tracking-tight">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-ink/10">
            {headers.map((header) => (
              <th key={header} scope="col" className="px-4 py-3 font-semibold text-ink">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-ink/10 last:border-0">
              {row.map((cell, index) => (
                <td key={`${cell}-${index}`} className={`px-4 py-3 ${index === 0 ? "font-medium text-ink" : "text-muted"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
