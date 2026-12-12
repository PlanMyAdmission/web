import styles from './SectionHeading.module.css'

export function SectionHeading({
  heading,
  subcopy,
  centered,
}: {
  heading: string
  subcopy?: string | null
  centered?: boolean
}) {
  return (
    <div className={centered ? `${styles.heading} ${styles.centered}` : styles.heading}>
      <h2>{heading}</h2>
      {subcopy && <p>{subcopy}</p>}
    </div>
  )
}
