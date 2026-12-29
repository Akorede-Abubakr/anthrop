import { PageHead, PageMeta } from '../components/ui'
import { posts } from '../data/site'

const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function Blog() {
  return (
    <>
      <PageMeta title="Blog" description="Guides on recruitment, HR training and leadership in Nigeria." />
      <PageHead title="Blog">
        <p>Guides on recruitment, HR and leadership in Nigeria, by Mrs. Dorcas James.</p>
      </PageHead>
      <section className="section">
        <ul className="wrap posts">
          {posts.map((p) => (
            <li key={p.path}>
              <a href={p.url} target="_blank" rel="noopener">
                <img src={p.image} width={810} height={385} alt="" loading="lazy" />
                <h2>{p.title}</h2>
                <time dateTime={p.date}>{format.format(new Date(p.date))}</time>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
