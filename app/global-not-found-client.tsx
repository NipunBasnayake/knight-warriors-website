'use client';

import Link from 'next/link';
import { useEffect, useSyncExternalStore } from 'react';
import enMessages from '../messages/en.json';
import siMessages from '../messages/si.json';

const subscribe = () => () => {};
const getIsSinhalaClient = () =>
  window.location.pathname === '/si' || window.location.pathname.startsWith('/si/');
const getIsSinhalaServer = () => false;

export function LocalizedGlobalNotFound() {
  // useSyncExternalStore guarantees zero React hydration mismatch (#418) between
  // static /_not-found SSR HTML and client-side /si/* URL paths.
  const isSinhala = useSyncExternalStore(subscribe, getIsSinhalaClient, getIsSinhalaServer);
  const t = isSinhala ? siMessages : enMessages;
  const prefix = isSinhala ? '/si' : '';

  useEffect(() => {
    document.documentElement.lang = isSinhala ? 'si-LK' : 'en-LK';
  }, [isSinhala]);

  return (
    <main id="main-content">
      <section className="page-hero">
        <div className="kw-container">
          <span className="kw-eyebrow" style={{ color: '#a9d8f4' }}>
            {t.notFound.eyebrow}
          </span>
          <h1>{t.notFound.title}</h1>
          <p>{t.notFound.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="kw-container empty-panel">
          <h2>{t.notFound.heading}</h2>
          <p>{t.notFound.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <Link className="kw-button kw-button-primary" href={prefix || '/'}>
              {t.notFound.homeButton} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="kw-button kw-button-blue" href={`${prefix}/programmes`}>
              {t.notFound.programmesButton}
            </Link>
            <Link className="kw-button kw-button-dark-outline" href={isSinhala ? '/' : '/si'}>
              {isSinhala ? 'English Home' : 'සිංහල මුල් පිටුව'}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
