import styles from './Monogram.module.css'

const skipped = new Set([
  'of',
  'the',
  'and',
  'at',
  'in',
  'for',
  'de',
  'des',
  'du',
  'et',
  'la',
  'le',
])

const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter((word) => /^\p{L}/u.test(word) && !skipped.has(word.toLowerCase()))
    .slice(0, 3)
    .map((word) => word[0].toUpperCase())
    .join('')

export function Monogram({ name }: { name: string }) {
  return (
    <span className={styles.monogram} aria-hidden="true">
      {initials(name)}
    </span>
  )
}
