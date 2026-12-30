/**
 * Image attribution without a permanent visual caption. A native, initially
 * closed details control works on touch and keyboard without custom JS.
 * The parent figure must be positioned relative for the overlay.
 */
export function PhotoInformation({
  label,
  credit,
  creditUrl,
  licenseUrl,
  licenseLabel,
  changes,
  caption,
  compact = false,
  inline = false,
}: {
  label: string;
  credit?: string;
  creditUrl?: string;
  licenseUrl?: string;
  licenseLabel?: string;
  changes?: string;
  caption?: string;
  compact?: boolean;
  inline?: boolean;
}) {
  if (!credit && !caption) return null;
  const resolvedLicenseLabel = licenseLabel ?? (credit?.includes("CC BY-SA 4.0") ? "CC BY-SA 4.0" : credit?.includes("CC BY 4.0") ? "CC BY 4.0" : undefined);
  const resolvedLicenseUrl = licenseUrl ?? (resolvedLicenseLabel === "CC BY-SA 4.0" ? "https://creativecommons.org/licenses/by-sa/4.0/" : resolvedLicenseLabel === "CC BY 4.0" ? "https://creativecommons.org/licenses/by/4.0/" : undefined);
  const control = (
    <details className={inline ? "mt-1" : ""}>
      <summary
        aria-label={`Image information: ${label}`}
        className={`${inline ? "relative" : "absolute right-1 top-1 z-10"} grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxide [&::-webkit-details-marker]:hidden`}
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-ink/85 text-chart shadow-sm ring-1 ring-chart/80">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
            <circle cx="10" cy="5.25" r="1.2" />
            <path d="M9.2 8h1.6v6.8H9.2z" />
          </svg>
        </span>
      </summary>
      <div className={`${compact ? "absolute right-0 top-12 z-20 w-64 max-w-[calc(100vw-3rem)]" : "mt-2"} border border-ink/15 bg-chart p-3 text-xs leading-5 text-ink shadow-sm`}>
        {caption && <p>{caption}</p>}
        {credit && <p className={caption ? "mt-1" : ""}>
          {creditUrl ? <a href={creditUrl} target="_blank" rel="noopener noreferrer" className="break-words underline decoration-ink/30 underline-offset-2">{credit}</a> : credit}
          {resolvedLicenseUrl && <> · <a href={resolvedLicenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-2">{resolvedLicenseLabel ?? "License"}</a></>}
          {changes && <> · {changes}</>}
        </p>}
      </div>
    </details>
  );
  return inline ? control : <figcaption>{control}</figcaption>;
}
