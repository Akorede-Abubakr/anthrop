import { ContactBand, PageHead, PageMeta } from '../components/ui'

const focus = [
  'Executive retreats and performance management sessions',
  'Public sector and legislative conferences',
  'Trade fairs and enterprise exhibitions',
  'Corporate strategy events',
  'End-to-end institutional event delivery',
]

export function Events() {
  return (
    <>
      <PageMeta title="Events" description="Conferences, executive retreats, trade fairs and institutional events designed and delivered by Anthrop." />
      <PageHead title="Conferences, retreats and institutional events" photo={{ src: '/images/conference-hall.webp', alt: 'Audience seated in a large conference hall' }}>
        <p>We combine strategy, facilitation, logistics and evaluation, so an event serves a clear objective.</p>
      </PageHead>
      <section className="section">
        <div className="wrap split">
          <h2>Events we deliver</h2>
          <ul className="plain-list">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>
      <section className="wrap photo-row" aria-label="Photos from past events">
        <img src="/images/delegation.webp" alt="Delegates at the Consulate General of Nigeria in New York" loading="lazy" />
        <img src="/images/certificates-three.webp" alt="Participants holding certificates" loading="lazy" />
        <img src="/images/team-uniform.webp" alt="A group in matching patterned outfits" loading="lazy" />
        <img src="/images/leadership-stage.webp" alt="Speakers on stage at a chamber of commerce event" loading="lazy" />
      </section>
      <ContactBand title="Planning a conference or retreat?" text="Tell us the objective, the audience and the date." />
    </>
  )
}
