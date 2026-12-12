import type { UniversityProfile as Profile } from '@/types/tools'
import styles from './profile.module.css'

export function UniversityProfile({ name, profile }: { name: string; profile: Profile }) {
  const { known_for, academics, campus, student_life, alumni } = profile
  const sections = [
    { heading: 'What you can study', text: academics },
    { heading: 'Campus and city', text: campus },
    { heading: 'Student life', text: student_life },
  ].filter(({ text }) => text)

  return (
    <div className={styles.profile}>
      {known_for.length > 0 && (
        <section>
          <h2>What {name} is known for</h2>
          <ul className={styles.known}>
            {known_for.map(({ title, detail }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {sections.length > 0 && (
        <div className={styles.sections}>
          {sections.map(({ heading, text }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      )}
      {alumni.length > 0 && (
        <section>
          <h2>People who studied here</h2>
          <ul className={styles.alumni}>
            {alumni.map((person) => (
              <li key={person.name}>
                <strong>{person.name}</strong>
                {person.known_for}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
