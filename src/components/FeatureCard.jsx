import './FeatureCard.css'

function FeatureCard({ number, icon, title, description }) {
  return (
    <article className="feature-card">
      {number && <span className="feature-card__number">{number}</span>}
      {icon && <span className="feature-card__icon">{icon}</span>}
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__desc">{description}</p>
    </article>
  )
}

export default FeatureCard
