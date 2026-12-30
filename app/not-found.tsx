import Link from 'next/link';
import { SiteChrome } from './components';

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="page-hero">
        <div className="kw-container">
          <span className="kw-eyebrow" style={{ color: '#a9d8f4' }}>
            Page not found
          </span>
          <h1>That square is empty.</h1>
          <p>
            The page you requested could not be found. Return to the Knight Warriors Chess Academy homepage or explore
            our key sections below.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="kw-container empty-panel">
          <h2>Where would you like to go next?</h2>
          <p>Use one of the verified academy pages below to continue browsing.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <Link className="kw-button kw-button-primary" href="/">
              Back to home <span aria-hidden="true">↗</span>
            </Link>
            <Link className="kw-button kw-button-blue" href="/programmes">
              Explore programmes
            </Link>
            <Link className="kw-button kw-button-dark-outline" href="/contact">
              Contact the academy
            </Link>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
