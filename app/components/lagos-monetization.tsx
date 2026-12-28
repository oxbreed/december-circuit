import Link from "next/link";
import {
  conciergeBirthdayHref,
  conciergeDayPassHref,
  conciergeTableHref,
  featureVenueHref,
  sponsorCalculatorHref,
} from "../lagos-guides";
import { FeaturedEnquiryLink } from "./tracked-link";

const button =
  "inline-flex max-w-full bg-ink px-4 py-3 text-left text-[11px] uppercase tracking-[0.16em] text-chart";
const secondary =
  "inline-flex max-w-full border border-ink/25 px-4 py-3 text-left text-[11px] uppercase tracking-[0.16em] text-ink hover:border-oxide hover:text-oxide";
const link = "underline decoration-ink/30 underline-offset-4 hover:text-oxide";

export function FeatureVenueCta({
  placement,
  heading = "Feature your venue, restaurant or resort",
}: {
  placement: string;
  heading?: string;
}) {
  return (
    <aside className="mt-10 border border-ink/15 bg-chart px-5 py-6 md:px-6">
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">Monthly featured slot</p>
      <h2 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">{heading}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        A labelled monthly featured slot puts a Lagos restaurant, beach resort or hangout in
        front of people already planning a weekend or Detty December trip. Listing a sourced
        place stays free. Paid slots are quoted by email and marked as paid placements. There
        is no public rate card.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <FeaturedEnquiryLink href={featureVenueHref} placement={placement} className={button}>
          Ask about a featured slot
        </FeaturedEnquiryLink>
        <Link href="/get-featured" className={secondary}>
          See Get featured
        </Link>
      </div>
    </aside>
  );
}

export function ConciergeCta({
  placement,
  heading = "Book a table, resort day pass or birthday setup",
}: {
  placement: string;
  heading?: string;
}) {
  return (
    <aside className="mt-8 border border-ink/15 bg-paper px-5 py-6 md:px-6">
      <p className="text-[11px] uppercase tracking-[0.22em] text-lagoon">Partner request</p>
      <h2 className="mt-2 font-display text-2xl leading-none tracking-tight md:text-3xl">{heading}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        This site does not take bookings or payments. Send a request and the team can pass it
        to a partner venue. The venue confirms the table, day pass or setup, and the price.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <FeaturedEnquiryLink href={conciergeTableHref} placement={`${placement}-table`} className={secondary}>
          Book a table
        </FeaturedEnquiryLink>
        <FeaturedEnquiryLink href={conciergeDayPassHref} placement={`${placement}-day-pass`} className={secondary}>
          Resort day pass
        </FeaturedEnquiryLink>
        <FeaturedEnquiryLink href={conciergeBirthdayHref} placement={`${placement}-birthday`} className={secondary}>
          Birthday setup
        </FeaturedEnquiryLink>
      </div>
      <p className="mt-4 text-sm leading-7 text-muted">
        Or write{" "}
        <a href="mailto:partners@dirtydecember.info" className={link}>
          partners@dirtydecember.info
        </a>
        .
      </p>
    </aside>
  );
}

export function CalculatorSponsorSlot() {
  return (
    <aside className="mt-10 border border-ink/15 bg-chart px-5 py-6 md:px-6">
      <p className="text-[11px] uppercase tracking-[0.22em] text-brass">Partner / sponsor this tool</p>
      <h2 className="mt-2 font-display text-2xl leading-none tracking-tight">Sponsor this calculator</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
        A labelled sponsor line can sit on this planning tool for a month at a time. The
        estimate stays independent: a sponsor cannot change the bands or the totals. Ask for
        a written quote.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <FeaturedEnquiryLink
          href={sponsorCalculatorHref}
          placement="lagos-calculator-sponsor"
          className={button}
        >
          Partner / sponsor this tool
        </FeaturedEnquiryLink>
        <Link href="/disclosure" className={secondary}>
          How placements are labelled
        </Link>
      </div>
    </aside>
  );
}
