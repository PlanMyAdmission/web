'use client'

import { Play, X } from 'lucide-react'
import { useRef, useState } from 'react'

import { PayloadImage } from '@/components/PayloadImage'
import type { StudentStoriesBlock } from '@/payload-types'
import styles from './styles.module.css'

const videoId = (url: string) => new URL(url).searchParams.get('v') ?? url.split('/').at(-1)

export function StoryCard({ story }: { story: StudentStoriesBlock['stories'][number] }) {
  const { name, university, quote, videoUrl, image } = story
  const dialog = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState(false)

  const open = () => {
    setPlaying(true)
    dialog.current?.showModal()
  }

  return (
    <figure className={styles.card}>
      <button
        className={styles.photo}
        type="button"
        aria-label={`Watch ${name}'s story`}
        onClick={open}
      >
        <PayloadImage media={image} sizes="(max-width: 900px) 280px, 25vw" />
        <span className={styles.play}>
          <Play size={15} fill="currentColor" aria-hidden="true" />
          Watch story
        </span>
      </button>
      {quote && <blockquote>{quote}</blockquote>}
      <figcaption>
        <strong>{name}</strong>
        {university}
      </figcaption>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label={`${name}'s story`}
        onClose={() => setPlaying(false)}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      >
        <button
          className={styles.close}
          type="button"
          aria-label="Close video"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId(videoUrl)}?autoplay=1&rel=0`}
            title={`${name}'s story`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
        )}
      </dialog>
    </figure>
  )
}
