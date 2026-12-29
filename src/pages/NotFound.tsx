import { Link } from 'react-router-dom'
import { PageHead, PageMeta } from '../components/ui'

export function NotFound() {
  return (
    <>
      <PageMeta title="Page not found" description="This page does not exist." />
      <PageHead title="This page doesn’t exist">
        <p>The link may be old or mistyped. Start from our services or go back home.</p>
        <p className="button-row">
          <Link className="button button-light" to="/our-services">See services</Link>
          <Link className="text-link" to="/">Go to the home page</Link>
        </p>
      </PageHead>
    </>
  )
}
