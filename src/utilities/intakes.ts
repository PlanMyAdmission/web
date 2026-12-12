const LEAD_TIME_MONTHS = 4
const SHOWN = 4

const starts = [
  { month: 0, label: 'Jan' },
  { month: 8, label: 'Sep' },
]

export function upcomingIntakes(now = new Date()): string[] {
  const earliest = new Date(now.getFullYear(), now.getMonth() + LEAD_TIME_MONTHS, 1)
  return Array.from({ length: 4 }, (_, offset) => now.getFullYear() + offset)
    .flatMap((year) =>
      starts.map(({ month, label }) => ({ date: new Date(year, month, 1), label, year })),
    )
    .filter(({ date }) => date >= earliest)
    .slice(0, SHOWN)
    .map(({ label, year }) => `${label} ${year}`)
}
