import { Link, useParams } from 'react-router-dom'
import { CaseStudy, ContactBand, FaqList, PageHead, PageMeta } from '../components/ui'
import { services, type Block } from '../data/site'
import { NotFound } from './NotFound'

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>
    case 'h3':
      return <h3>{block.text}</h3>
    case 'p':
      return <p>{block.text}</p>
    case 'list':
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i.text}>
              {i.term && <strong>{i.term}: </strong>}
              {i.text}
            </li>
          ))}
        </ul>
      )
    case 'table':
      return (
        <table>
          <thead>
            <tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) =>
                  i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} data-label={block.head[i]}>{cell}</td>,
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'case':
      return <CaseStudy study={block} />
  }
}

export function ServicePage() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)
  if (!service) return <NotFound />

  return (
    <>
      <PageMeta title={service.name} description={service.summary} />
      <PageHead title={service.headline} photo={service.photo}>
        <p>{service.summary}</p>
        <Link className="button button-light" to={`/contact-us?need=${service.need}`}>Request a consultation</Link>
      </PageHead>
      <div className="wrap article-grid">
        <article className="article">
          {service.intro.map((p) => <p key={p} className="lead">{p}</p>)}
          {service.body.map((b, i) => <BlockView key={i} block={b} />)}
          {service.faqs.length > 0 && (
            <>
              <h2>Frequently asked questions</h2>
              <FaqList items={service.faqs} />
            </>
          )}
        </article>
        <nav className="side-nav" aria-label="Other services">
          <h2>Other services</h2>
          {services.filter((s) => s !== service).map((s) => (
            <Link key={s.slug} to={`/service/${s.slug}`}>{s.name}</Link>
          ))}
        </nav>
      </div>
      <ContactBand title="Talk to a consultant about your team" text="We acknowledge every enquiry within one working day." need={service.need} />
    </>
  )
}
