import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to the matching element when the URL contains a hash
 * (used by the "Models", "Workshop" and "Contact" nav entries),
 * otherwise restores the top of the page on navigation.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })

      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
