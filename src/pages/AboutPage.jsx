import FeatureCard from '../components/FeatureCard.jsx'
import Footer from '../components/Footer.jsx'
import './AboutPage.css'

const PRINCIPLES = [
  {
    icon: '🤝',
    title: 'Built on trade, not tuition',
    description:
      'Every session is a swap. You teach something, you learn something. No platform fee sits between the two.',
  },
  {
    icon: '🧭',
    title: 'A path, not a course catalog',
    description:
      'Skills connect to other skills. SkillPath maps your next move instead of dumping a list of unrelated courses on you.',
  },
  {
    icon: '🌍',
    title: 'Real people, real places',
    description:
      'Matches are local-first. Most trades happen over coffee, in a garage, or on a video call with someone in your city.',
  },
]

function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero__inner">
          <span className="eyebrow">About SkillPath</span>
          <h1 className="about-hero__title">
            We built the app we wished existed when we were learning everything the slow way.
          </h1>
          <p className="about-hero__lede">
            SkillPath is a peer-to-peer learning app. Instead of paying for lessons, you trade them —
            your guitar chords for someone else's spreadsheet formulas, your home-cooked dal for
            someone else's pottery wheel. The app's only job is finding the other half of that trade
            and getting out of the way.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <div className="container about-mission__inner">
          <div className="about-mission__copy">
            <h2>Why a "path" and not just a marketplace</h2>
            <p>
              Most learning apps treat every skill as a separate transaction. We think skills are
              connected — the discipline from learning an instrument carries over into language
              practice, and the patience from cooking carries over into debugging code. SkillPath
              tracks your learning as a single continuous path rather than a stack of disconnected
              purchases, so progress in one area is visible alongside everything else you're building.
            </p>
          </div>
          <div className="about-mission__stats">
            <div>
              <strong>12,400+</strong>
              <span>skills traded to date</span>
            </div>
            <div>
              <strong>340</strong>
              <span>cities with active mentors</span>
            </div>
            <div>
              <strong>0</strong>
              <span>rupees changing hands</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-principles">
        <div className="container">
          <div className="about-principles__head">
            <span className="eyebrow">What we stand for</span>
            <h2>Three ideas behind every feature</h2>
          </div>
          <div className="about-principles__grid">
            {PRINCIPLES.map((p) => (
              <FeatureCard
                key={p.title}
                icon={p.icon}
                title={p.title}
                description={p.description}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default AboutPage
