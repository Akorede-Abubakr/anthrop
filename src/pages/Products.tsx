import { PageHead, PageMeta } from '../components/ui'
import { productPrice, products } from '../data/site'

export function Products() {
  return (
    <>
      <PageMeta title="Digital products" description="HR handbooks, workbooks and editable templates for Nigerian businesses." />
      <PageHead title="HR handbooks and templates">
        <p>Practical resources for HR professionals, business owners and managers in Nigeria, written by Mrs. Dorcas James.</p>
      </PageHead>
      <section className="section">
        <ul className="wrap products">
          {products.map((p) => (
            <li key={p.title}>
              <img src={p.image} width={640} height={960} loading="lazy" alt={`Cover of ${p.title}`} />
              <div>
                <h2>{p.title}</h2>
                <p>{p.text}</p>
                <a className="button" href={p.url} target="_blank" rel="noopener" aria-label={`Buy ${p.title} on Selar for ${productPrice}`}>
                  Buy on Selar, {productPrice}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
