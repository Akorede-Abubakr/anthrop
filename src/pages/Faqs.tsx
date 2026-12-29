import { ContactBand, FaqList, PageHead, PageMeta } from '../components/ui'
import { faqGroups } from '../data/site'

export function Faqs() {
  return (
    <>
      <PageMeta title="FAQs" description="Answers about our services, fees, recruitment process, HR outsourcing and locations." />
      <PageHead title="Frequently asked questions" />
      <section className="section faq-groups">
        {faqGroups.map((g) => (
          <div key={g.title} className="wrap split">
            <h2>{g.title}</h2>
            <FaqList items={g.items} />
          </div>
        ))}
      </section>
      <ContactBand title="Didn’t find the answer?" text="Call us, or send your question and we will reply within one working day." />
    </>
  )
}
