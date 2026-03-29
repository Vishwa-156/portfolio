import { useEffect } from 'react'

/**
 * Attaches an IntersectionObserver that adds the class `is-visible`
 * to every element with the attribute [data-reveal].
 * Optional [data-delay="N"] sets a CSS animation-delay in ms.
 */
export function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0
            entry.target.style.animationDelay = `${delay}ms`
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    targets.forEach(t => observer.observe(t))
    return () => observer.disconnect()
  }, [])
}
