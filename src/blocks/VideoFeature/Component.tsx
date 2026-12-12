import { Play } from 'lucide-react'

import { PayloadImage } from '@/components/PayloadImage'
import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import type { VideoFeatureBlock } from '@/payload-types'
import styles from './styles.module.css'

export function VideoFeatureComponent({
  heading,
  body,
  points,
  button,
  videoUrl,
  videoTitle,
  image,
}: VideoFeatureBlock) {
  return (
    <section className={styles.section}>
      <div className={styles.wrap}>
        <div>
          <h2>{heading}</h2>
          {body && <p className={styles.body}>{body}</p>}
          <ul className={styles.points}>
            {points?.map(({ id, icon, title, description }) => (
              <li key={id}>
                <span className={styles.icon}>
                  <Icon name={icon} size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          {button?.label && button.url && (
            <ButtonLink href={button.url} arrow>
              {button.label}
            </ButtonLink>
          )}
        </div>
        <a
          className={styles.video}
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${videoTitle} on YouTube`}
        >
          <span className={styles.frame}>
            <PayloadImage media={image} sizes="(max-width: 900px) 100vw, 50vw" />
            <span className={styles.play}>
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </span>
          <span className={styles.caption}>{videoTitle}</span>
        </a>
      </div>
    </section>
  )
}
