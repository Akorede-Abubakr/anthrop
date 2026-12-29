import type { CSSProperties } from 'react'
import { partners } from '../data/site'

export function PartnerMarquee() {
  return (
    <section className="partners">
      <div className="wrap">
        <h2>Registered with, accredited by or partnered with</h2>
      </div>
      <div className="partners-window">
        <ul style={{ '--count': partners.length } as CSSProperties}>
          {partners.map((p, i) => (
            <li key={p.name} style={{ '--i': i } as CSSProperties}>
              <img src={p.src} alt={p.name} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
