import type { ReactNode } from 'react'
import { Plus } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import type { CaseBlock, Faq, Need } from '../data/site'
import { steps } from '../data/site'

export function PageMeta({ title, description }: { title: string; description: string }) {
  return (
    <>
      <title>{`${title} | Anthrop Management Limited`}</title>
      <meta name="description" content={description} />
    </>
  )
}

type PageHeadProps = { title: string; children?: ReactNode; photo?: { src: string; alt: string; position?: string } }

export function PageHead({ title, children, photo }: PageHeadProps) {
  return (
    <section className={photo ? 'page-head has-photo' : 'page-head'}>
      <div className="wrap page-head-copy">
        <h1>{title}</h1>
        {children}
      </div>
      {photo && (
        <img className="page-head-photo" src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
      )}
    </section>
  )
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <Plus size={20} aria-hidden />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Steps() {
  return (
    <ol className="steps">
      {steps.map((s) => (
        <li key={s.name}>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function CaseStudy({ study }: { study: CaseBlock }) {
  return (
    <section className="case">
      <h2>{study.title}</h2>
      <div className="case-grid">
        <div>
          <h3>The challenge</h3>
          <p>{study.challenge}</p>
          <h3>What we did</h3>
          <p>{study.solution}</p>
        </div>
        <div>
          <h3>Results</h3>
          <ul>
            {study.results.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ContactBand({ title, text, need }: { title: string; text: string; need?: Need }) {
  return (
    <section className="band">
      <div className="wrap band-row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="button button-light" to={need ? `/contact-us?need=${need}` : '/contact-us'}>
          Request a consultation
        </Link>
      </div>
    </section>
  )
}
