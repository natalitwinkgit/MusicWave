const compactNumberFormatter = new Intl.NumberFormat("uk-UA", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const longDateFormatter = new Intl.DateTimeFormat("uk-UA", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return "0:00";
  }

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function formatCompactNumber(value: number): string {
  if (!Number.isFinite(value) || value <= 0) {
    return "0";
  }

  return compactNumberFormatter.format(value);
}

export function formatLongDate(value: string | null): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return longDateFormatter.format(date);
}

export function formatRelativeDate(value: string | null): string {
  if (!value) {
    return "Щойно з'явилося";
  }

  const timestamp = new Date(value).getTime();

  if (Number.isNaN(timestamp)) {
    return "Свіжий реліз";
  }

  const diffSeconds = Math.floor((Date.now() - timestamp) / 1000);

  if (diffSeconds < 60) {
    return "Щойно";
  }

  const intervals = [
    { unit: "рік", plural: "роки", many: "років", seconds: 31_536_000 },
    { unit: "місяць", plural: "місяці", many: "місяців", seconds: 2_592_000 },
    { unit: "тиждень", plural: "тижні", many: "тижнів", seconds: 604_800 },
    { unit: "день", plural: "дні", many: "днів", seconds: 86_400 },
    { unit: "година", plural: "години", many: "годин", seconds: 3_600 },
    { unit: "хвилина", plural: "хвилини", many: "хвилин", seconds: 60 },
  ] as const;

  for (const interval of intervals) {
    const amount = Math.floor(diffSeconds / interval.seconds);

    if (amount >= 1) {
      const word = getPluralForm(amount, interval.unit, interval.plural, interval.many);
      return `${amount} ${word} тому`;
    }
  }

  return "Щойно";
}

export function truncateText(value: string | null | undefined, maxLength: number): string {
  if (!value) {
    return "";
  }

  return value.length > maxLength
    ? `${value.slice(0, Math.max(maxLength - 1, 0)).trimEnd()}…`
    : value;
}

export function slugify(value: string): string {
  return (
    value
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "musicwave"
  );
}

export function formatSourceBadge(
  source: "audius" | "itunes",
  playbackType: "stream" | "preview",
) {
  if (source === "itunes" && playbackType === "preview") {
    return "iTunes Preview";
  }

  if (source === "itunes") {
    return "iTunes";
  }

  return "Audius Stream";
}

function getPluralForm(
  value: number,
  singular: string,
  plural: string,
  many: string,
) {
  const mod10 = value % 10;
  const mod100 = value % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return singular;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return plural;
  }

  return many;
}
