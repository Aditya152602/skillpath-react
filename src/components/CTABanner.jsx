import { Link } from 'react-router-dom'
import './CTABanner.css'

function CTABanner({
  title = 'Your next skill is one trade away.',
  subtitle = 'Tell us what you want to learn and what you can teach. Matching takes under a minute.',
  ctaLabel = 'Get matched',
  ctaTo = '/contact',
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-banner__box">
        <div className="cta-banner__dots" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <h2 className="cta-banner__title">{title}</h2>
        <p className="cta-banner__subtitle">{subtitle}</p>
        <Link to={ctaTo} className="btn btn-primary">
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}

export default CTABanner
