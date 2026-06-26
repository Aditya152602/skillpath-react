import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <>
      <section className="not-found">
        <div className="container not-found__inner">
          <svg
            className="not-found__svg"
            viewBox="0 0 360 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M20 130 C 80 140, 120 110, 160 95 C 190 84, 205 70, 220 60"
              stroke="#54D6BD"
              strokeWidth="2"
              strokeDasharray="6 10"
              strokeLinecap="round"
            />
            <circle cx="20" cy="130" r="7" fill="#0F1729" stroke="#54D6BD" strokeWidth="2" />
            <circle cx="220" cy="60" r="6" fill="#0F1729" stroke="var(--danger)" strokeWidth="2" />
            <text x="232" y="65" fill="var(--danger)" fontSize="20" fontFamily="var(--font-mono)">
              ?
            </text>
          </svg>

          <span className="eyebrow">Dead end</span>
          <h1 className="not-found__title">404 — this path doesn't exist yet.</h1>
          <p className="not-found__lede">
            The page you're looking for was never mapped, or the trade behind it fell through.
            Let's get you back to a path that goes somewhere.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to homepage
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default NotFoundPage
