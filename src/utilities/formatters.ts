export const percent = (value: number) => `${Math.round(value)}%`

export const dollars = (value: number) => `$${value.toLocaleString('en-US')}`

export const longDate = (value: string) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export const shortDate = (value: string) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })

const rupeesPerDollar = 90

export const inLakh = (dollarAmount: number) =>
  `₹${((dollarAmount * rupeesPerDollar) / 100_000).toFixed(1)} lakh`

export const conversionNote = `Rupee amounts use ₹${rupeesPerDollar} to the dollar`

export const placeOf = ({ city, country }: { city: string | null; country: string }) =>
  city && city !== country ? `${city}, ${country}` : country
