import { Link } from 'react-router-dom'
import './HeroSection.css'

const DEFAULT_STOPS = [
  { label: 'COOKING', top: '78%', left: '6%' },
  { label: 'PYTHON', top: '52%', left: '34%' },
  { label: 'DESIGN', top: '58%', left: '64%' },
  { label: 'GUITAR', top: '14%', left: '88%' },
]

function HeroSection({
  eyebrow = 'Peer-to-peer learning',
  title = "Every skill has a path. We just help you find yours.",
  subtitle = "SkillPath pairs you with real people nearby who already know what you're trying to learn — and lets you teach what you know in return. No tuition, just trade.",
  primaryCta = { label: 'Find your path', to: '/contact' },
  secondaryCta = { label: 'How it works', to: '/about' },
  stops = DEFAULT_STOPS,
}) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__subtitle">{subtitle}</p>
          <div className="hero__actions">
            <Link to={primaryCta.to} className="btn btn-primary">
              {primaryCta.label}
            </Link>
            <Link to={secondaryCta.to} className="btn btn-ghost">
              {secondaryCta.label}
            </Link>
          </div>
          <div className="hero__stats">
            <div>
              <strong>12,400+</strong>
              <span>skills traded</span>
            </div>
            <div>
              <strong>340</strong>
              <span>cities</span>
            </div>
            <div>
              <strong>4.8/5</strong>
              <span>avg. mentor rating</span>
            </div>
          </div>
        </div>

        <div className="hero__graphic" aria-hidden="true">
          <svg
            className="hero__path-svg"
            viewBox="0 0 420 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30 300 C 90 320, 110 240, 150 220 C 200 195, 210 150, 250 130 C 290 110, 300 70, 360 40"
              stroke="#3B4A78"
              strokeWidth="2"
              strokeDasharray="1 10"
              strokeLinecap="round"
            />
            <path
              className="hero__path-draw"
              d="M30 300 C 90 320, 110 240, 150 220 C 200 195, 210 150, 250 130 C 290 110, 300 70, 360 40"
              stroke="#54D6BD"
              strokeWidth="2"
              strokeDasharray="6 10"
              strokeLinecap="round"
            />
            <circle cx="30" cy="300" r="7" fill="#0F1729" stroke="#54D6BD" strokeWidth="2" />
            <circle cx="150" cy="220" r="6" fill="#0F1729" stroke="#9BA6C4" strokeWidth="2" />
            <circle cx="250" cy="130" r="6" fill="#0F1729" stroke="#9BA6C4" strokeWidth="2" />
            <circle cx="360" cy="40" r="8" fill="#F2B33D" />
          </svg>

          {stops.map((stop) => (
            <span
              key={stop.label}
              className="hero__chip"
              style={{ top: stop.top, left: stop.left }}
            >
              {stop.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
