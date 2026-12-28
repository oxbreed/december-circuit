/**
 * Planning-band maths for the Lagos weekend / Detty December calculator.
 * Figures are mid-points of December 2026 planning ranges, not live quotes.
 */

export const BUDGET_FX = {
  checked: "27 December 2026",
  ngnPerUsd: 1397,
  ngnPerGbp: 1786,
  source: "CBN official sell rates published for 27 December 2026",
} as const;

export type TripArea = "mainland" | "island" | "both";
export type VibeTier = "budget" | "mid" | "baller";
export type ActivityId = "dining" | "beach" | "nightlife" | "transport";

export type BudgetInput = {
  days: number;
  area: TripArea;
  vibe: VibeTier;
  activities: readonly ActivityId[];
};

export type BudgetLine = {
  id: string;
  label: string;
  ngn: number;
  note: string;
};

export type BudgetEstimate = {
  days: number;
  nights: number;
  area: TripArea;
  vibe: VibeTier;
  lines: BudgetLine[];
  totalNgn: number;
  totalUsd: number;
  totalGbp: number;
};

const stayNight: Record<TripArea, Record<VibeTier, number>> = {
  mainland: { budget: 28000, mid: 70000, baller: 190000 },
  island: { budget: 48000, mid: 125000, baller: 380000 },
  both: { budget: 38000, mid: 98000, baller: 285000 },
};

const diningDay: Record<TripArea, Record<VibeTier, number>> = {
  mainland: { budget: 8000, mid: 18000, baller: 45000 },
  island: { budget: 12000, mid: 28000, baller: 75000 },
  both: { budget: 10000, mid: 23000, baller: 60000 },
};

const beachOnce: Record<VibeTier, number> = {
  budget: 8000,
  mid: 28000,
  baller: 140000,
};

const nightlifeNight: Record<VibeTier, number> = {
  budget: 10000,
  mid: 35000,
  baller: 110000,
};

const airportReturn: Record<VibeTier, number> = {
  budget: 25000,
  mid: 50000,
  baller: 120000,
};

const localDay: Record<TripArea, Record<VibeTier, number>> = {
  mainland: { budget: 5000, mid: 12000, baller: 28000 },
  island: { budget: 7000, mid: 16000, baller: 35000 },
  both: { budget: 8000, mid: 18000, baller: 40000 },
};

export function clampDays(value: number) {
  if (!Number.isFinite(value)) return 3;
  return Math.min(14, Math.max(1, Math.round(value)));
}

export function nightsFor(days: number) {
  const length = clampDays(days);
  return length === 1 ? 0 : length - 1;
}

function roundNaira(value: number) {
  return Math.round(value / 100) * 100;
}

export function ngnToUsd(ngn: number) {
  return Math.round((ngn / BUDGET_FX.ngnPerUsd) * 100) / 100;
}

export function ngnToGbp(ngn: number) {
  return Math.round((ngn / BUDGET_FX.ngnPerGbp) * 100) / 100;
}

export function formatNgn(value: number) {
  return `₦${Math.round(value).toLocaleString("en-NG")}`;
}

export function formatUsd(value: number) {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function formatGbp(value: number) {
  return `£${value.toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function estimateLagosBudget(input: BudgetInput): BudgetEstimate {
  const days = clampDays(input.days);
  const nights = nightsFor(days);
  const area = input.area;
  const vibe = input.vibe;
  const activities = new Set(input.activities);
  const lines: BudgetLine[] = [];

  if (nights > 0) {
    const rate = stayNight[area][vibe];
    lines.push({
      id: "stay",
      label: "Stay",
      ngn: roundNaira(rate * nights),
      note: `${nights} night${nights === 1 ? "" : "s"} · ${formatNgn(rate)} planning rate per night`,
    });
  } else {
    lines.push({
      id: "stay",
      label: "Stay",
      ngn: 0,
      note: "Day trip — no overnight in this estimate",
    });
  }

  if (activities.has("dining")) {
    const rate = diningDay[area][vibe];
    lines.push({
      id: "dining",
      label: "Dining",
      ngn: roundNaira(rate * days),
      note: `${days} day${days === 1 ? "" : "s"} · ${formatNgn(rate)} planning rate per day`,
    });
  }

  if (activities.has("beach")) {
    const rate = beachOnce[vibe];
    lines.push({
      id: "beach",
      label: "Beach or resort day",
      ngn: roundNaira(rate),
      note: "One beach or day-pass outing in this trip",
    });
  }

  if (activities.has("nightlife")) {
    const nightsOut = Math.max(1, nights || 1);
    const rate = nightlifeNight[vibe];
    lines.push({
      id: "nightlife",
      label: "Nightlife or concerts",
      ngn: roundNaira(rate * nightsOut),
      note: `${nightsOut} night${nightsOut === 1 ? "" : "s"} out · ${formatNgn(rate)} planning rate`,
    });
  }

  if (activities.has("transport")) {
    const airport = airportReturn[vibe];
    const local = localDay[area][vibe] * days;
    lines.push({
      id: "transport",
      label: "Airport and local transport",
      ngn: roundNaira(airport + local),
      note: `Airport return ${formatNgn(airport)} plus ${days} day${days === 1 ? "" : "s"} of local rides`,
    });
  }

  const totalNgn = lines.reduce((sum, line) => sum + line.ngn, 0);
  return {
    days,
    nights,
    area,
    vibe,
    lines,
    totalNgn,
    totalUsd: ngnToUsd(totalNgn),
    totalGbp: ngnToGbp(totalNgn),
  };
}

const areaLabel: Record<TripArea, string> = {
  mainland: "Mainland",
  island: "Island",
  both: "Mainland and Island",
};

const vibeLabel: Record<VibeTier, string> = {
  budget: "Budget",
  mid: "Mid-range",
  baller: "Baller",
};

export function budgetShareText(estimate: BudgetEstimate, pageUrl: string) {
  const lines = [
    "Lagos weekend / Detty December budget",
    `${estimate.days} day${estimate.days === 1 ? "" : "s"} · ${areaLabel[estimate.area]} · ${vibeLabel[estimate.vibe]}`,
    ...estimate.lines
      .filter((line) => line.ngn > 0)
      .map((line) => `${line.label}: ${formatNgn(line.ngn)}`),
    `Total: ${formatNgn(estimate.totalNgn)} · ${formatGbp(estimate.totalGbp)} · ${formatUsd(estimate.totalUsd)}`,
    "Planning estimate, not a quote.",
    pageUrl,
  ];
  return lines.join("\n");
}

export { areaLabel, vibeLabel };
