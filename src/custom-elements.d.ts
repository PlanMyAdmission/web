import type React from 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'digiiq-chatbot': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id': string
      }
    }
  }
}
