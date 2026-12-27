'use client'

import { useState } from 'react'
import styles from './post.module.css'

export default function CopyPrompt({ label, text }: { label: string; text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 2000)
  }

  return (
    <div className={styles.prompt}>
      <div className={styles.promptBar}>
        <span>{label}</span>
        <button type="button" onClick={copy} aria-label={`Copy: ${label}`}>
          <span aria-live="polite">
            {state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it to copy' : 'Copy'}
          </span>
        </button>
      </div>
      <pre>{text}</pre>
    </div>
  )
}
