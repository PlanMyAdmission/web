import type { Option } from './Field'
import styles from './forms.module.css'

export function OptionTiles({
  name,
  legend,
  options,
  defaultValue,
}: {
  name: string
  legend: string
  options: readonly Option[]
  defaultValue?: string
}) {
  return (
    <fieldset>
      <legend className={styles.label}>{legend}</legend>
      <div className={styles.tiles}>
        {options.map(({ value, label }) => (
          <label className={styles.tile} key={value}>
            <input type="radio" name={name} value={value} defaultChecked={value === defaultValue} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
