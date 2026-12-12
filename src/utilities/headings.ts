import type { Post } from '@/payload-types'

type LexicalNode = { type?: string; tag?: string; text?: string; children?: LexicalNode[] }

const textOf = (node: LexicalNode): string =>
  node.text ?? (node.children ?? []).map(textOf).join('')

export const slugifyHeading = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const headingText = (node: object) => textOf(node as LexicalNode)

export const sectionsOf = (content: Post['content']) =>
  ((content?.root.children ?? []) as LexicalNode[])
    .filter((node) => node.type === 'heading' && node.tag === 'h2')
    .map(textOf)
