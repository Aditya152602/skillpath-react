import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col footer__brand">
          <span className="footer__logo">SkillPath</span>
          <p className="footer__tagline">
            Every skill has a path. Trade what you know for what you don't.
          </p>
        </div>

        <div className="footer__col">
          <span className="eyebrow">Navigate</span>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <span className="eyebrow">Get in touch</span>
          <ul className="footer__list">
            <li>hello@skillpath.app</li>
            <li>Kanpur, India</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {year} SkillPath. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
