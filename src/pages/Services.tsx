import { Link } from 'react-router-dom'
import { ContactBand, PageHead, PageMeta } from '../components/ui'
import { services } from '../data/site'

export function Services() {
  return (
    <>
      <PageMeta title="Services" description="Training, recruitment, performance management, management consultancy, digital and vocational services across Nigeria." />
      <PageHead title="Services">
        <p>
          Structured, performance-focused work that strengthens institutions, develops leaders and improves how teams
          run. Delivered nationwide, with international partners.
        </p>
      </PageHead>
      <section className="section">
        <ul className="wrap service-list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/service/${s.slug}`}>
                <img src={s.photo.src} alt="" loading="lazy" style={{ objectPosition: s.photo.position }} />
                <div>
                  <h2>{s.name}</h2>
                  <p>{s.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand title="Not sure which service fits?" text="Describe the problem and a consultant will recommend a way forward." />
    </>
  )
}
