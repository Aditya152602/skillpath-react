import './TestimonialSection.css'

const DEFAULT_TESTIMONIALS = [
  {
    name: 'Ananya R.',
    trade: 'Taught Excel · Learned Pottery',
    quote:
      "I spent three weekends learning to throw a bowl on a wheel from someone two streets away, in exchange for teaching her pivot tables. Neither of us paid a rupee.",
  },
  {
    name: 'Rohan M.',
    trade: 'Taught Guitar · Learned Python',
    quote:
      "Tutorials never stuck for me. Having an actual mentor who traded guitar lessons for Python sessions made the feedback loop instant.",
  },
  {
    name: 'Fatima S.',
    trade: 'Taught Public Speaking · Learned Baking',
    quote:
      "The matching felt oddly precise. My mentor wanted exactly what I was good at, and I wanted exactly what she was good at.",
  },
]

function TestimonialSection({ testimonials = DEFAULT_TESTIMONIALS }) {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials__head">
          <span className="eyebrow">Real trades</span>
          <h2 className="testimonials__title">People who found their path</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <figure className="testimonial-card" key={t.name}>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>
                <span className="testimonial-card__avatar">{t.name.charAt(0)}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.trade}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialSection
