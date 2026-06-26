import HeroSection from '../components/HeroSection.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import TestimonialSection from '../components/TestimonialSection.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Footer from '../components/Footer.jsx'
import './LandingPage.css'

const STEPS = [
  {
    number: '01',
    icon: '📝',
    title: 'Post a skill',
    description:
      "List what you can teach and what you're hoping to learn. Takes about ninety seconds.",
  },
  {
    number: '02',
    icon: '🔍',
    title: 'Get matched',
    description:
      'Our matching looks for the rare overlap: someone who wants what you teach, and teaches what you want.',
  },
  {
    number: '03',
    icon: '🔄',
    title: 'Trade sessions',
    description:
      'Meet up or hop on a call. Most trades run 3-4 sessions, swapped one-for-one, no money involved.',
  },
  {
    number: '04',
    icon: '📈',
    title: 'Track your path',
    description:
      'Every skill you pick up gets logged on your path — a visual record of how far you have come.',
  },
]

function LandingPage() {
  return (
    <>
      <HeroSection />

      <section className="how-it-works">
        <div className="container">
          <div className="how-it-works__head">
            <span className="eyebrow">The loop</span>
            <h2 className="how-it-works__title">Four steps, zero invoice</h2>
            <p className="how-it-works__subtitle">
              SkillPath runs on trade instead of tuition. Here's the whole loop, start to finish.
            </p>
          </div>

          <div className="how-it-works__grid">
            {STEPS.map((step) => (
              <FeatureCard
                key={step.number}
                number={step.number}
                icon={step.icon}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />
      <CTABanner />
      <Footer />
    </>
  )
}

export default LandingPage
