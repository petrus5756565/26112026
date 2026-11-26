import { useEffect, useRef } from 'react'
import s from './cursorSticker.module.css'

export function CursorSticker() {
  const stickerRef = useRef(null)

  useEffect(() => {
    const sticker = stickerRef.current
    if (!sticker) return

    const moveSticker = (event) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return

      sticker.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
      sticker.style.opacity = '1'
    }

    const hideSticker = () => {
      sticker.style.opacity = '0'
    }

    window.addEventListener('pointermove', moveSticker, { passive: true })
    window.addEventListener('blur', hideSticker)

    return () => {
      window.removeEventListener('pointermove', moveSticker)
      window.removeEventListener('blur', hideSticker)
    }
  }, [])

  return (
    <svg
      ref={stickerRef}
      className={s.sticker}
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" fill="#ffd45c" stroke="#181818" strokeWidth="3" />
      <ellipse cx="22" cy="26" rx="3" ry="4" fill="#181818" />
      <ellipse cx="42" cy="26" rx="3" ry="4" fill="#181818" />
      <path
        d="M19 37c3 7 8 11 13 11s10-4 13-11"
        fill="none"
        stroke="#181818"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
