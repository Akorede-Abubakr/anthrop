import { ContactBand, PageHead, PageMeta, Steps } from '../components/ui'

const rest = [
  ['Results', 'We are performance-focused. Measurable outcomes define our success.'],
  ['Effectiveness', 'Our solutions are structured, practical, and implementation-driven.'],
  ['Satisfaction', 'We work in true partnership with our clients, aligning closely with institutional objectives.'],
  ['Trust', 'Integrity, transparency, and accountability guide our relationships.'],
]

const strengths = [
  ['Performance-driven methodology', 'We separate activity from measurable outcomes. Every engagement is structured around performance indicators, KPIs, and long-term sustainability.'],
  ['Integrated enterprise solutions', 'From executive recruitment and talent consultancy to digital training and AI training, we provide end-to-end solutions, not fragmented services.'],
  ['Public and private sector expertise', 'We understand governance systems, legislative processes, institutional reform, and corporate strategy.'],
  ['Local depth, global perspective', 'Through international training programs and global partnerships, we integrate world-class standards into Nigerian institutional realities.'],
  ['Execution-focused consultancy', 'We don’t just recommend. We support implementation, monitoring, and measurable impact.'],
]

export function About() {
  return (
    <>
      <PageMeta title="About us" description="A fully Nigerian-owned management consultancy headquartered in Lagos, with more than ten years of work across public and private sectors." />
      <PageHead title="A Nigerian consultancy focused on performance" photo={{ src: '/images/leadership-stage.webp', alt: 'Six people standing on stage at a Nigerian-British Chamber of Commerce event', position: '50% 42%' }}>
        <p>
          Headquartered in Lagos, we have spent more than ten years supporting public institutions, legislative bodies,
          companies, SMEs, professional associations and development organizations.
        </p>
      </PageHead>

      <section className="section" id="mission">
        <div className="wrap mission">
          <div>
            <h2>Our mission</h2>
            <p>
              To provide the highest quality and trusted professional services that enhance performance across corporate
              and public sector institutions.
            </p>
          </div>
          <div>
            <h2>Our vision</h2>
            <p>
              To rank among the top three Capacity Development, Human Capital Solutions providers and Business Advisory
              organizations in Nigeria, and among the top ten in Africa by 2028.
            </p>
          </div>
        </div>
      </section>

      <section className="rest">
        <div className="wrap">
          <h2>We want to give every client REST</h2>
          <dl>
            {rest.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>What sets us apart</h2>
            <img className="rounded" src="/images/team-uniform.webp" loading="lazy" alt="A group in matching patterned outfits at an Anthrop event" />
          </div>
          <dl className="strengths">
            {strengths.map(([term, text]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <h2>How an engagement runs</h2>
          <Steps />
        </div>
      </section>
      <ContactBand title="Your performance becomes our responsibility" text="Tell us what you want to improve and we will propose a plan." />
    </>
  )
}
