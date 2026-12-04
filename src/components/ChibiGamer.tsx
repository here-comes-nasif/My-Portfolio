import { useEffect, useRef } from 'react'

export function ChibiGamer() {
  const mascot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = mascot.current
    if (!element) return

    const hide = () => { element.hidden = true }
    const syncVisibility = () => { element.hidden = document.hidden }

    syncVisibility()
    document.addEventListener('visibilitychange', syncVisibility)
    window.addEventListener('pagehide', hide)
    window.addEventListener('pageshow', syncVisibility)
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility)
      window.removeEventListener('pagehide', hide)
      window.removeEventListener('pageshow', syncVisibility)
    }
  }, [])

  return <div ref={mascot} className="chibi-gamer" aria-hidden="true">
    <svg viewBox="0 0 96 96" width="96" height="96" focusable="false">
      <path fill="#090c0e" fillOpacity=".72" d="M16 85h64v4H16zM25 89h46v3H25z" />
      <g stroke="#101419" strokeWidth="2.5" strokeLinejoin="round">
        <path fill="#29373d" d="M36 64h25l11 14-5 8H29l-6-8z" />
        <path fill="#d4dcdb" d="m32 76-10 3-3 5 4 3h14l3-5-3-5zm32 0 10 3 3 5-4 3H59l-3-5 3-5z" />
        <path fill="#526a70" d="M33 57q15-11 30 0l8 14-7 8H32l-7-8z" />
        <path fill="#354953" stroke="none" d="m27 70 6-8 4 7-4 9-7-6zm42 0-6-8-4 7 4 9 7-6z" />
      </g>
      <g className="chibi-head" stroke="#12161b" strokeWidth="2.5" strokeLinejoin="round">
        <path fill="#ce8a68" d="M29 34q-8-3-8 5t10 8m36-13q8-3 8 5t-10 8" />
        <path fill="#e5a881" d="M28 31q0-18 20-18t20 18v12q0 15-20 17-20-2-20-17z" />
        <path fill="#f2bd94" stroke="none" d="M32 34q3 2 7 1 13-4 23-4l3 4v10q-3 10-17 12-11-1-14-7z" />
        <path fill="#242a34" d="M25 36q-5-7 0-18 5-9 17-11l-4-4 14 4 7-3-1 5q15 3 14 19l-3 7-5-5-2-8q-11 12-25 12l4-7-11 8z" />
        <path fill="none" stroke="#56616d" strokeWidth="2" strokeLinecap="round" d="M29 24q4-9 17-11m5 1 7-2" />
        <path fill="#b5d0cb" fillOpacity=".47" d="M30 37h15v7l-3 3h-8l-3-3zm21 0h15l-1 7-3 3h-8l-3-3z" />
        <path fill="none" strokeLinecap="round" d="M45 40h6m-3 12h3" />
        <path d="M38 41v2m20-2v2" strokeLinecap="round" />
        <path stroke="#dc887e" strokeWidth="2" strokeLinecap="round" d="M34 50h3m22 0h3" />
      </g>
      <g className="chibi-console" stroke="#12161b" strokeWidth="2.5" strokeLinejoin="round">
        <path fill="#d18e6e" d="M29 62q-6 0-7 5-1 6 7 7l6-3v-7zm38 0q6 0 7 5 1 6-7 7l-6-3v-7z" />
        <rect x="27" y="59" width="42" height="18" rx="4" fill="#b3c7c6" />
        <rect x="37" y="62" width="22" height="12" rx="2" fill="#284947" strokeWidth="1.5" />
        <path fill="#83d8b6" stroke="none" d="M39 70h4v-2h4v-3h6v3h4v4H39z" />
        <path className="chibi-player-pixel" fill="#e9f9d0" stroke="none" d="M41 66h3v3h-3z" />
        <path className="chibi-thumb" d="M31 67h5m-2.5-2.5v5" fill="none" stroke="#3c5156" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M62 65h2m1 4h1" stroke="#556d73" strokeWidth="1.7" strokeLinecap="round" />
      </g>
    </svg>
  </div>
}
