import { FaqList, PageHead, PageMeta } from '../components/ui'
import { contact } from '../data/site'

const faqs = [
  {
    q: 'How do I apply for a job?',
    a: `Send your application to ${contact.jobsEmail}, with the job title you are applying for as the subject of the email. Please do not use the business enquiry form for job applications. It is reserved for organisations requesting our services.`,
  },
  {
    q: 'Do you charge job seekers a fee?',
    a: 'No. Anthrop Management Limited never charges candidates any fee for recruitment, job placement or interviews.',
  },
  {
    q: 'How can I tell whether a job offer from Anthrop Management is genuine?',
    a: 'Anthrop Management will never ask you to pay money to secure an interview or a job. Genuine communication from us comes only from our official email addresses ending in @anthropmanagement.com and our published phone numbers. If you are in any doubt, please call us to verify a message before responding.',
  },
]

export function Jobs() {
  return (
    <>
      <PageMeta title="Jobs" description="Send your CV to Anthrop Management for roles with employers across Nigeria." />
      <PageHead title="Find your next role" photo={{ src: '/images/client-portrait.webp', alt: 'A man in a white shirt seated at a boardroom table', position: '50% 25%' }}>
        <p>We recruit at every level for employers across Nigeria, from entry-level roles to board positions.</p>
        <a className="button button-light" href={`mailto:${contact.jobsEmail}`}>Email your CV</a>
      </PageHead>
      <section className="section" id="submit-cv">
        <div className="wrap split">
          <div>
            <h2>Submit your CV</h2>
            <p>
              Send it to <a href={`mailto:${contact.jobsEmail}`}>{contact.jobsEmail}</a>, with the job title you
              are applying for as the subject.
            </p>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  )
}
