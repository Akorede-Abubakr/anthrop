import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHead, PageMeta } from '../components/ui'
import { contact, legal, needs } from '../data/site'

type Field = 'name' | 'email' | 'phone' | 'organisation' | 'message' | 'consent'
type Errors = Partial<Record<Field, string>>

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const value = (f: Field) => String(data.get(f) ?? '').trim()
  if (!value('name')) errors.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(value('email'))) errors.email = 'Enter an email address like name@company.com.'
  if (value('phone').replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number we can call.'
  if (!value('organisation')) errors.organisation = 'Enter your organisation’s name.'
  if (!value('message')) errors.message = 'Tell us briefly what you need.'
  if (!data.get('consent')) errors.consent = 'Tick the box to agree before sending.'
  return errors
}

const inputs: { name: Field; label: string; type: string; autoComplete: string }[] = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'organisation', label: 'Organisation', type: 'text', autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
]

function ErrorText({ field, errors }: { field: Field; errors: Errors }) {
  return errors[field] ? <p className="error" id={`${field}-error`}>{errors[field]}</p> : null
}

// There is no backend yet, so the enquiry opens pre-written in the visitor's WhatsApp or email app.
function EnquiryForm() {
  const [params] = useSearchParams()
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState<'WhatsApp' | 'email' | null>(null)
  const requested = needs.find((n) => n === params.get('need')) ?? 'Enquiry'

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setOpened(null)
      ;(form.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const byEmail = submitter?.value === 'email'
    const text = [
      `Need: ${data.get('need')}`,
      `Name: ${data.get('name')}`,
      `Organisation: ${data.get('organisation')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      '',
      String(data.get('message')),
    ].join('\n')
    if (byEmail) {
      const subject = encodeURIComponent(`Consultation request: ${data.get('need')}`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(text)}`
    } else {
      window.open(`${contact.whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    }
    setOpened(byEmail ? 'email' : 'WhatsApp')
  }

  const aria = (f: Field) => ({
    'aria-invalid': Boolean(errors[f]),
    'aria-describedby': errors[f] ? `${f}-error` : undefined,
  })

  return (
    <form className="enquiry" onSubmit={submit} noValidate>
      <h2>Request a consultation</h2>
      <div className="field">
        <label htmlFor="need">What do you need help with?</label>
        <select id="need" name="need" key={requested} defaultValue={requested}>
          {needs.map((n) => <option key={n} value={n}>{n === 'Enquiry' ? 'General enquiry' : n}</option>)}
        </select>
      </div>
      {inputs.map((i) => (
        <div className="field field-half" key={i.name}>
          <label htmlFor={i.name}>{i.label}</label>
          <input id={i.name} name={i.name} type={i.type} autoComplete={i.autoComplete} {...aria(i.name)} />
          <ErrorText field={i.name} errors={errors} />
        </div>
      ))}
      <div className="field">
        <label htmlFor="message">Your message</label>
        <textarea id="message" name="message" rows={5} {...aria('message')} />
        <ErrorText field="message" errors={errors} />
      </div>
      <div className="field">
        <label className="check">
          <input type="checkbox" name="consent" {...aria('consent')} />
          <span>
            I agree to the <a href={legal[2].url} target="_blank" rel="noopener">terms and conditions</a> and <a href={legal[0].url} target="_blank" rel="noopener">privacy policy</a>.
          </span>
        </label>
        <ErrorText field="consent" errors={errors} />
      </div>
      <div className="field button-row">
        <button className="button" type="submit" value="whatsapp">Continue in WhatsApp</button>
        <button className="button button-outline" type="submit" value="email">Continue by email</button>
      </div>
      <p className="field form-status" role="status">
        {opened && `Your message is ready in ${opened === 'email' ? 'your email app' : 'WhatsApp'}. Press send there to reach us. If nothing opened, call ${contact.phones[0]}.`}
      </p>
    </form>
  )
}

export function Contact() {
  return (
    <>
      <PageMeta title="Contact us" description="Call, WhatsApp, email or visit Anthrop Management in Ikeja, Lagos." />
      <PageHead title="Talk to a consultant">
        <p>Your first 15-minute call is free and without obligation. We acknowledge every enquiry within one working day.</p>
      </PageHead>
      <section className="section">
        <div className="wrap contact-grid">
          <EnquiryForm />
          <dl className="contact-details">
            <div>
              <dt>Call</dt>
              {contact.phones.map((p) => <dd key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></dd>)}
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd><a href={contact.whatsappUrl} target="_blank" rel="noopener">{contact.whatsapp}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            </div>
            <div>
              <dt>Visit</dt>
              <dd>{contact.address}</dd>
              <dd><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener">Open in Google Maps</a></dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{contact.hours}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
