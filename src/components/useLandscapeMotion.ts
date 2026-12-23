import { useEffect } from 'react'

export function useLandscapeMotion() {
  useEffect(() => {
    // Keep the chapter fragments used by the previous homepage working.
    const chapters: Record<string, string> = {
      morning: 'top', daytime: 'experience', sunset: 'story', night: 'work',
    }
    const target = location.hash.slice(1)
    if (target) document.getElementById(chapters[target] ?? target)?.scrollIntoView({ behavior: 'instant' })

    if (!window.ResizeObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let cancelled = false
    let dispose: (() => void) | undefined
    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const heroScroll = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.needle', { rotation: 38, svgOrigin: '50 50', ease: 'none', scrollTrigger: heroScroll })
        gsap.to('.valley', { yPercent: 6, ease: 'none', scrollTrigger: heroScroll })
        const observer = new ResizeObserver(() => ScrollTrigger.refresh())
        observer.observe(document.querySelector('main')!)
        return () => observer.disconnect()
      })
      dispose = () => media.revert()
    }
    void animate().catch(() => { /* All content remains usable without animation. */ })
    return () => { cancelled = true; dispose?.() }
  }, [])
}
