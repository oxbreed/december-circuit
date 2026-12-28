/** Official Saily wordmark. Black on light surfaces; white or yellow on dark. */
export function SailyWordmark({
  tone = "black",
  className = "h-10 w-auto",
}: {
  tone?: "black" | "white" | "yellow";
  className?: string;
}) {
  return (
    // Official SVG wordmark from the Saily affiliate asset pack.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/partners/saily-logo-${tone}.svg`}
      alt="Saily"
      width={174}
      height={107}
      className={className}
    />
  );
}
