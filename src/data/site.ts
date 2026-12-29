import servicesJson from './services.json'
import faqsJson from './faqs.json'

export type Faq = { q: string; a: string }
export type ListItem = { term?: string; text: string }
export type CaseBlock = {
  type: 'case'
  title: string
  challenge: string
  solution: string
  results: string[]
}
export type Block =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'list'; items: ListItem[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | CaseBlock

type ServiceContent = {
  slug: string
  name: string
  headline: string
  intro: string[]
  body: Block[]
  faqs: Faq[]
}
export type Need = 'Training' | 'Recruitment' | 'Consultancy' | 'Partnership' | 'Enquiry'
type Photo = { src: string; alt: string; position?: string }
export type Service = ServiceContent & { summary: string; photo: Photo; need: Need }

export const needs: Need[] = ['Training', 'Recruitment', 'Consultancy', 'Partnership', 'Enquiry']

const extras: Record<string, { summary: string; photo: Photo; need: Need }> = {
  'training-and-human-resources-development': {
    summary: 'Role-focused training built from an assessment of your team’s actual skill gaps.',
    photo: { src: '/images/workshop-tables.webp', alt: 'Participants seated at round tables during an Anthrop workshop' },
    need: 'Training',
  },
  'leadership-and-executive-training': {
    summary: 'Programmes for boards, executives and managers, in Nigeria and abroad.',
    photo: { src: '/images/boardroom-presenter.webp', alt: 'A facilitator leading an executive session in a boardroom', position: '50% 40%' },
    need: 'Training',
  },
  'recruitment-and-talent-management-expatriate-local': {
    summary: 'Executive search, local hiring, and expatriate quota and permit compliance.',
    photo: { src: '/images/consultation.webp', alt: 'An Anthrop consultant in conversation with a client across a desk', position: '50% 60%' },
    need: 'Recruitment',
  },
  'performance-management-and-project-consultancy': {
    summary: 'KPI systems, balanced scorecards and hands-on project oversight.',
    photo: { src: '/images/boardroom-screen.webp', alt: 'A team reviewing slides around a long meeting table', position: '50% 45%' },
    need: 'Consultancy',
  },
  'management-consultancy-and-advisory': {
    summary: 'Staff audits, competency gap analysis and workforce restructuring.',
    photo: { src: '/images/panel-session.webp', alt: 'A panel seated in front of a world map mural' },
    need: 'Consultancy',
  },
  'digital-training-and-advisory': {
    summary: 'Software skills, data protection and automation for working teams.',
    photo: { src: '/images/classroom.webp', alt: 'A trainer presenting to a class beside a projector screen' },
    need: 'Training',
  },
  'vocational-education-and-entrepreneurship-development': {
    summary: 'Practical trades, business incubation and donor-funded programmes.',
    photo: { src: '/images/cohort.webp', alt: 'A training cohort standing together with Anthrop banners' },
    need: 'Partnership',
  },
}

export const services: Service[] = (servicesJson as ServiceContent[]).map((s) => ({ ...s, ...extras[s.slug] }))
export const faqGroups = faqsJson as { title: string; items: Faq[] }[]

export const contact = {
  address: '27 Acme Road, Agidingbi, Ikeja, Lagos, Nigeria',
  email: 'info@anthropmanagement.com',
  jobsEmail: 'recruitment@anthropmanagement.com',
  phones: ['+234 803 371 3519', '+234 812 330 3836'],
  whatsapp: '+234 813 234 2552',
  whatsappUrl: 'https://wa.me/2348132342552',
  hours: 'Monday to Friday, 8:00am to 5:00pm',
}

export const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/anthrop-management-limited/' },
  { name: 'Instagram', url: 'https://instagram.com/anthropmanagement123' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100083397694791' },
  { name: 'X', url: 'https://x.com/ANTHROPMANAGEM1' },
]

export const partners = [
  { src: '/images/partner-cmd.webp', name: 'Centre for Management Development' },
  { src: '/images/partner-smedan.webp', name: 'Small and Medium Enterprises Development Agency of Nigeria' },
  { src: '/images/partner-nepc.webp', name: 'Nigerian Export Promotion Council' },
  { src: '/images/partner-scrum.webp', name: 'International Scrum Institute' },
  { src: '/images/partner-epoch.webp', name: 'Epoch African Foundation' },
  { src: '/images/partner-leva.webp', name: 'Leva Solutions' },
]

export const steps = [
  { name: 'Discover', text: 'We assess your organization, identify performance gaps, and define clear objectives.' },
  { name: 'Design', text: 'We develop tailored HR, business, or training solutions aligned with your goals.' },
  { name: 'Implement', text: 'We support execution: deploying systems, facilitating training, and guiding teams.' },
  { name: 'Optimize', text: 'We monitor performance, measure results, and refine strategies for sustainable growth.' },
]

// Quoted from the firm's public Google reviews.
export const reviews = [
  {
    quote:
      'We engaged them in 2023 on human resources and human Capital development. The result has been amazing. […] Staff Productivity has improved by 148% in the last 3 years. Staff turnover has been reduced to near zero.',
    name: 'Abosede Adedeji',
    detail: 'Grand Towers Group',
  },
  {
    quote: 'Excellent customer service and top-notch expertise. They were professional, helpful, and clearly knew what they were doing.',
    name: 'Vivian James',
  },
  {
    quote: 'They are one of the best human resource experts I had come across in recent time.',
    name: 'Dr. Babatunde Adeyemo',
    detail: 'CEO, Pellican-Valley Nigeria Ltd.',
  },
]

export const products = [
  {
    title: 'The Complete HR Policy Handbook',
    text: 'Five essential workplace policies to understand and structure properly: onboarding, exit, recruitment, sexual harassment and disciplinary.',
    image: '/images/book-policy.webp',
    url: 'https://selar.com/6474509sj9',
  },
  {
    title: 'Executive & Leadership Training Companion Guide',
    text: 'A before, during and after workbook with a 90-day leadership action plan, so training turns into changed habits.',
    image: '/images/book-leadership.webp',
    url: 'https://selar.com/86dvf13r07',
  },
  {
    title: 'The Complete HR Compliance Checklist & Workbook',
    text: 'An audit-ready toolkit covering nine compliance areas, with a scorecard and a 30-60-90 day roadmap.',
    image: '/images/book-compliance.webp',
    url: 'https://selar.com/7c7010d870',
  },
  {
    title: 'Employee Handbook Template',
    text: 'A fully editable handbook for Nigerian businesses. Add your own name, logo, policies and workplace practices.',
    image: '/images/book-handbook.webp',
    url: 'https://selar.com/6474509sj9',
  },
]
export const productPrice = '₦15,000'

const live = 'https://anthropmanagement.com'
export const posts = [
  { title: 'How AI Is Changing Recruitment and HR Management', date: '2026-12-16', path: 'ai-changing-recruitment-hr-management-nigeria', image: 'blog-ai-transformin' },
  { title: 'Holiday Bonus Guide for Employees in Nigeria', date: '2026-12-07', path: 'holiday-bonus-nigeria-guide', image: 'blog-holiday-bonus' },
  { title: 'Executive Programmes in Nigeria: 2027 Guide', date: '2026-12-04', path: 'executive-programmes-in-nigeria-guide', image: 'blog-executive-prog' },
  { title: 'What Is HR Training and Development?', date: '2026-12-02', path: 'hr-training-and-development', image: 'blog-what-is-hr-tra' },
  { title: '5 Smart Ways to Recruit and Train Right in 2027', date: '2026-11-21', path: 'smart-ways-to-recruit-and-train-right', image: 'blog-smart-recruitm' },
  { title: '5 Smart Ways to Hire the Right People in 2027', date: '2026-11-16', path: 'smart-ways-to-hire-the-right-people', image: 'blog-5-smart-ways-t' },
].map((p) => ({ ...p, url: `${live}/${p.path}/`, image: `/images/${p.image}.webp` }))

export const legal = [
  { name: 'Privacy policy', url: `${live}/privacy-policy/` },
  { name: 'Legal information', url: `${live}/legal-information/` },
  { name: 'Terms and conditions', url: `${live}/terms-conditions/` },
  { name: 'Refunds and cancellation', url: `${live}/refund-cancellation-policy/` },
]
