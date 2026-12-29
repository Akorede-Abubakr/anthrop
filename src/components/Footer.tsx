import { Link } from 'react-router-dom'
import { contact, legal, services, socials } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Anthrop Management Limited</p>
          <address>
            {contact.address}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
            ))}
            <a href={contact.whatsappUrl} target="_blank" rel="noopener">WhatsApp {contact.whatsapp}</a>
          </address>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          {services.map((s) => (
            <Link key={s.slug} to={`/service/${s.slug}`}>{s.name}</Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link to="/about-us">About us</Link>
          <Link to="/events">Events</Link>
          <Link to="/faqs">FAQs</Link>
          <Link to="/jobs#submit-cv">Submit your CV</Link>
          <Link to="/contact-us">Contact us</Link>
        </nav>
        <nav aria-label="Social media">
          <h2>Follow us</h2>
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>
          ))}
        </nav>
      </div>
      <div className="wrap footer-legal">
        <span>© {new Date().getFullYear()} Anthrop Management Limited</span>
        {legal.map((l) => (
          <a key={l.name} href={l.url} target="_blank" rel="noopener">{l.name}</a>
        ))}
      </div>
    </footer>
  )
}
