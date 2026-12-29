import { DownloadSimple } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { ContactBand, PageHead, PageMeta } from '../components/ui'

const current = [
  { name: '2026 programmes in Nigeria', file: '/downloads/nigeria-trainings-2026.pdf', size: 'PDF, 1.7 MB' },
  { name: '2026 international programmes', file: '/downloads/international-trainings-2026.pdf', size: 'PDF, 4.2 MB' },
]
const past = [
  { name: '2024 calendar', file: '/downloads/training-calendar-2024.pdf', size: 'PDF, 3.5 MB' },
  { name: '2023 calendar', file: '/downloads/training-calendar-2023.jpg', size: 'JPG, 0.2 MB' },
]
const photos = [
  { src: '/images/workshop-tables.webp', alt: 'Participants at round tables during a workshop' },
  { src: '/images/certificate-handover.webp', alt: 'A participant receiving a certificate' },
  { src: '/images/conference-hall.webp', alt: 'A selfie from the audience of a large conference hall' },
  { src: '/images/boardroom-screen.webp', alt: 'A session around a boardroom table' },
]

function Downloads({ items }: { items: typeof current }) {
  return (
    <ul className="downloads">
      {items.map((d) => (
        <li key={d.file}>
          <a href={d.file} download>
            <DownloadSimple size={24} aria-hidden />
            <strong>{d.name}</strong>
            <span>{d.size}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Trainings() {
  return (
    <>
      <PageMeta title="Trainings" description="Download the 2026 Nigeria and international training calendars and register for a programme." />
      <PageHead title="Training programmes" photo={{ src: '/images/boardroom.webp', alt: 'A training session around a boardroom table' }}>
        <p>Open programmes in Nigeria and abroad, or a private programme designed around your team.</p>
        <Link className="button button-light" to="/contact-us?need=Training">Register for a programme</Link>
      </PageHead>
      <section className="section">
        <div className="wrap split">
          <h2>Download the calendars</h2>
          <div>
            <Downloads items={current} />
            <h3 className="downloads-past">Past years</h3>
            <Downloads items={past} />
          </div>
        </div>
      </section>
      <section className="wrap photo-row" aria-label="Photos from past programmes">
        {photos.map((p) => <img key={p.src} {...p} loading="lazy" />)}
      </section>
      <ContactBand title="Want a programme for your own team?" text="We deliver at your premises, at a venue you choose, or online." need="Training" />
    </>
  )
}
