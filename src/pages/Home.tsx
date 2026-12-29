import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ContactBand, FaqList, Steps } from '../components/ui'
import { faqGroups, needs, partners, reviews, services, type Need } from '../data/site'

const outcomes = [
  {
    result: '15 positions filled in 32 days',
    text: 'An oilfield services firm in Port Harcourt needed 12 local engineers and 3 foreign technical directors, with expired expatriate quotas.',
    slug: 'recruitment-and-talent-management-expatriate-local',
  },
  {
    result: '35% lower project delay costs',
    text: 'A 45-employee construction firm in Lagos completed a customized 60-day training programme.',
    slug: 'training-and-human-resources-development',
  },
  {
    result: '28% drop in staff turnover',
    text: 'An 80-employee financial services firm in Lagos completed a 6-week leadership programme.',
    slug: 'leadership-and-executive-training',
  },
]

const homeFaqs = [...faqGroups[0].items.slice(0, 2), ...faqGroups[1].items]

function Hero() {
  const [need, setNeed] = useState<Need>('Training')
  const navigate = useNavigate()
  return (
    <section className="hero">
      <div className="hero-photo">
        <img
          src="/images/boardroom.webp"
          width={1920}
          height={1446}
          fetchPriority="high"
          alt="An Anthrop facilitator leading a training session around a long boardroom table"
        />
      </div>
      <svg className="hero-orbit" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="1000" cy="480" rx="985" ry="760" pathLength="1" />
      </svg>
      <div className="wrap hero-copy">
        <h1>HR, recruitment and training in Nigeria, measured by performance</h1>
        <p>We help companies and public institutions hire well, train their people and run better.</p>
        <form
          className="need-picker"
          onSubmit={(e) => {
            e.preventDefault()
            navigate(`/contact-us?need=${need}`)
          }}
        >
          <fieldset>
            <legend>What do you need help with?</legend>
            {needs.slice(0, 4).map((n) => (
              <label key={n}>
                <input type="radio" name="need" value={n} checked={need === n} onChange={() => setNeed(n)} />
                <span>{n}</span>
              </label>
            ))}
          </fieldset>
          <button type="submit" className="button button-light">Request a consultation</button>
          <p className="fine">Your first 15-minute call is free.</p>
        </form>
      </div>
    </section>
  )
}

function ServiceIndex() {
  const [active, setActive] = useState(0)
  return (
    <section className="section">
      <div className="wrap service-index">
        <div>
          <h2>What we do</h2>
          <ul>
            {services.map((s, i) => (
              <li key={s.slug} className={i === active ? 'is-active' : undefined}>
                <Link to={`/service/${s.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                  <strong>{s.name}</strong>
                  <span>{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="service-photos" aria-hidden="true">
          {services.map((s, i) => (
            <img
              key={s.slug}
              src={s.photo.src}
              alt=""
              loading="lazy"
              className={i === active ? 'is-active' : undefined}
              style={{ objectPosition: s.photo.position }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Home() {
  const [lead, ...others] = reviews
  const [mainOutcome, ...otherOutcomes] = outcomes
  return (
    <>
      <title>HR Consulting Firm in Lagos | Anthrop Management Limited</title>
      <meta
        name="description"
        content="Anthrop Management Limited is an HR, recruitment, training and management consultancy in Ikeja, Lagos, serving organisations across Nigeria."
      />
      <Hero />

      <section className="partners">
        <div className="wrap">
          <h2>Registered with, accredited by or partnered with</h2>
          <ul>
            {partners.map((p) => (
              <li key={p.name}><img src={p.src} alt={p.name} /></li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceIndex />

      <section className="founder">
        <div className="wrap founder-grid">
          <figure>
            <img src="/images/dorcas-james.webp" width={518} height={444} loading="lazy" alt="Mrs. Dorcas James" />
            <figcaption>Mrs. Dorcas James, Lead Consultant and CEO</figcaption>
          </figure>
          <div>
            <h2>We don’t just consult. We partner.</h2>
            <p>
              We work alongside our clients, designing systems, building capability, strengthening governance
              structures, and supporting implementation until measurable performance outcomes are achieved.
            </p>
            <p>
              Anthrop is fully Nigerian-owned and based in Lagos. In more than ten years we have made over 200 HR and
              talent placements and supported 964 business growth outcomes across the country.
            </p>
            <Link className="text-link" to="/about-us">More about Anthrop</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>What changed for our clients</h2>
          <div className="outcomes">
            <Link className="outcome-main" to={`/service/${mainOutcome.slug}`}>
              <img src="/images/consultation.webp" alt="" loading="lazy" />
              <div>
                <h3>{mainOutcome.result}</h3>
                <p>{mainOutcome.text}</p>
                <span className="text-link">Read the case study</span>
              </div>
            </Link>
            {otherOutcomes.map((o) => (
              <Link key={o.slug} className="outcome" to={`/service/${o.slug}`}>
                <h3>{o.result}</h3>
                <p>{o.text}</p>
                <span className="text-link">Read the case study</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <h2>How an engagement runs</h2>
          <Steps />
        </div>
      </section>

      <section className="section">
        <div className="wrap training-teaser">
          <div className="training-copy">
            <h2>Join an open training programme</h2>
            <p>Programmes run in Nigeria and abroad. We can also deliver one privately for your team.</p>
            <Link className="button" to="/trainings">See the training calendars</Link>
          </div>
          <img className="t-a" src="/images/delegation.webp" loading="lazy" alt="Programme delegates at the Consulate General of Nigeria in New York" />
          <img className="t-b" src="/images/certificates-three.webp" loading="lazy" alt="Participants holding certificates" />
          <img className="t-c" src="/images/participants-writing.webp" loading="lazy" alt="Participants taking notes at a training table" />
        </div>
      </section>

      <section className="reviews">
        <div className="wrap reviews-grid">
          <h2>From our Google reviews</h2>
          <figure className="review-lead">
            <blockquote>{lead.quote}</blockquote>
            <figcaption>{lead.name}, {lead.detail}</figcaption>
          </figure>
          {others.map((r) => (
            <figure key={r.name}>
              <blockquote>{r.quote}</blockquote>
              <figcaption>{[r.name, r.detail].filter(Boolean).join(', ')}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Before you call</h2>
            <Link className="text-link" to="/faqs">Read all FAQs</Link>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <ContactBand title="Tell us what your organisation needs" text="We acknowledge every enquiry within one working day." />
    </>
  )
}
