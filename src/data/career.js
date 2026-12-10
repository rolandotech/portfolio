import { experiences } from "./experience.js";

const MONTHS = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function parseMonthYear(value) {
  const match = value.match(/([A-Za-z]+)\.?\s+(\d{4})/);
  if (!match) return null;

  const month = MONTHS[match[1].slice(0, 3)];
  if (month === undefined) return null;

  return new Date(Number(match[2]), month, 1);
}

function parsePeriod(period, asOf) {
  const [startLabel, endLabel = ""] = period.split(/\s+[—–-]\s+/);
  const start = parseMonthYear(startLabel);
  if (!start) return null;

  if (/present/i.test(endLabel)) {
    return { start, end: asOf };
  }

  const endMonth = parseMonthYear(endLabel);
  if (!endMonth) return null;

  return {
    start,
    end: new Date(endMonth.getFullYear(), endMonth.getMonth() + 1, 1),
  };
}

function monthsBetween(start, end) {
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  if (end.getDate() < start.getDate()) months -= 1;

  return Math.max(months, 0);
}

function mergeRanges(ranges) {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const merged = [];

  for (const range of sorted) {
    const last = merged[merged.length - 1];
    if (!last || range.start > last.end) {
      merged.push({ start: range.start, end: range.end });
      continue;
    }

    if (range.end > last.end) last.end = range.end;
  }

  return merged;
}

export function getYearsOfExperience(asOf = new Date()) {
  const ranges = experiences
    .map((item) => parsePeriod(item.period, asOf))
    .filter(Boolean);

  if (!ranges.length) return 1;

  const months = mergeRanges(ranges).reduce(
    (total, range) => total + monthsBetween(range.start, range.end),
    0,
  );

  return Math.max(Math.floor(months / 12), 1);
}

// Completed years of development work. Gaps are excluded, and jobs that
// overlap are counted once.
export const yearsOfExperience = getYearsOfExperience();
