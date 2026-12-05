import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react'
import { mediaUrl, site } from '../data/content'
import { usePointerSurface } from '../hooks/usePointerSurface'
import { CellularAutomaton } from './CellularAutomaton'

export function Hero() {
  const buttonRef = usePointerSurface<HTMLAnchorElement>()
  return <div id="top" className="hero-section section-shell">
    <p className="hero-overline mono">{site.role}</p>
    <div className="hero-main">
      <div className="hero-identity">
        <h1 id="hero-heading" aria-label={site.name}>{['TAHMID', 'NASIF', 'TAMAL'].map((line, i) => <span className="headline-mask" key={line}><span className={`headline-line headline-line--${i}`} aria-hidden="true">{line}</span></span>)}</h1>
        <div className="hero-actions"><a ref={buttonRef} href="#projects" className="button button--primary magnetic">Explore Projects <ArrowDownRight size={18} /></a></div>
      </div>
      <div className="hero-showcase">
        <CellularAutomaton />
        <a
          className="resume-card"
          href={mediaUrl(site.resume.pdf)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${site.name}’s résumé (PDF, opens in a new tab)`}
        >
          <img className="resume-preview" src={mediaUrl(site.resume.preview)} alt="" width="340" height="480" decoding="async" fetchPriority="low" />
          <span className="resume-caption">
            <FileText size={15} aria-hidden="true" />
            <span>Résumé</span>
            <ArrowUpRight className="resume-arrow" size={14} aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  </div>
}
