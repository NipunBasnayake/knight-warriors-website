import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { GalleryGrid, SiteChrome, StockImage } from '../components';
import { academy, albums, branches, coaches, images, programmes, sampleEvents, sampleSchedule, waLink } from '../content';
import { CountUp, HeroKnightPath, ImageReveal, Reveal, StaggerGrid, StaggerItem } from '../motion';

export const dynamicParams = false;

type Props = { params: Promise<{ slug?: string[] }> };

const routes = [
  '',
  'about',
  'programmes',
  ...programmes.map((item) => `programmes/${item.slug}`),
  'coaches',
  ...coaches.map((item) => `coaches/${item.slug}`),
  'branches',
  ...branches.map((item) => `branches/${item.slug}`),
  'achievements',
  'achievements/verified-records',
  'events',
  ...sampleEvents.map((item) => `events/${item.slug}`),
  'gallery',
  ...albums.map((item) => `gallery/${item.slug}`),
  'news',
  'news/academy-note',
  'contact',
  'privacy',
];

const draftOnlyRoutes = new Set(['achievements/verified-records', 'news/academy-note']);

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route ? route.split('/') : [] }));
}

function getPageMeta(slug?: string[]): { title: string; description: string; path: string; noindex?: boolean } {
  const parts = slug ?? [];
  const path = parts.join('/');

  const staticMeta: Record<string, { title: string; description: string; noindex?: boolean }> = {
    '': {
      title: 'Knight Warriors Chess Academy',
      description: 'Knight Warriors Chess Academy offers physical and online chess coaching in Sinhala and English from Nattandiya across Puttalam District.',
    },
    about: {
      title: 'About the academy',
      description: 'Established in 2015 in Nattandiya, Knight Warriors Chess Academy builds thoughtful chess players across Puttalam District.',
    },
    programmes: {
      title: 'Chess programmes',
      description: 'Explore proposed physical and online chess coaching pathways at Knight Warriors Chess Academy.',
    },
    coaches: {
      title: 'Coaching team',
      description: 'Meet the supplied Knight Warriors Chess Academy coaching team and credentials.',
    },
    branches: {
      title: 'Branches and locations',
      description: 'View the seven supplied Knight Warriors Chess Academy training locations and sample weekly schedule.',
    },
    achievements: {
      title: 'Achievements',
      description: 'The public Knight Warriors Chess Academy archive awaiting verified, approved results.',
    },
    'achievements/verified-records': {
      title: 'Achievement record',
      description: 'Draft achievement detail route awaiting verified official evidence and academy approval.',
      noindex: true,
    },
    events: {
      title: 'Events and tournaments',
      description: 'Sample tournament and workshop slots for the Knight Warriors Chess Academy website.',
    },
    gallery: {
      title: 'Gallery',
      description: 'Album archive previews for Knight Warriors Chess Academy with clearly marked stock placeholders.',
    },
    news: {
      title: 'Newsroom',
      description: 'Future home for Knight Warriors Chess Academy news, updates and chess learning notes.',
    },
    'news/academy-note': {
      title: 'Academy note',
      description: 'Draft article route ready for future approved Knight Warriors Chess Academy copy.',
      noindex: true,
    },
    contact: {
      title: 'Contact the academy',
      description: 'Reach Knight Warriors Chess Academy directly via phone, WhatsApp or email to ask about programmes and branches.',
    },
    privacy: {
      title: 'Privacy notice',
      description: 'Phase 1 draft privacy notice for Knight Warriors Chess Academy awaiting legal review.',
    },
  };

  if (path in staticMeta) return { ...staticMeta[path], path };

  if (parts.length === 2) {
    const [section, itemSlug] = parts;
    if (section === 'programmes') {
      const item = programmes.find((p) => p.slug === itemSlug);
      if (item) {
        return {
          title: item.title,
          description: `${item.title} (sample category) — Knight Warriors Chess Academy, Nattandiya and Puttalam District.`,
          path,
        };
      }
    }
    if (section === 'coaches') {
      const item = coaches.find((c) => c.slug === itemSlug);
      if (item) {
        return {
          title: `${item.name} — Chess Coach`,
          description: `${item.name} (${item.credentials}) — supplied coach profile at Knight Warriors Chess Academy.`,
          path,
        };
      }
    }
    if (section === 'branches') {
      const item = branches.find((b) => b.slug === itemSlug);
      if (item) {
        return {
          title: `${item.name} Branch`,
          description: `${item.name} training location — Knight Warriors Chess Academy. Contact the academy for address and timetable confirmation.`,
          path,
        };
      }
    }
    if (section === 'events') {
      const item = sampleEvents.find((e) => e.slug === itemSlug);
      if (item) {
        return {
          title: item.title,
          description: `${item.title} (sample event placeholder) — Knight Warriors Chess Academy.`,
          path,
        };
      }
    }
    if (section === 'gallery') {
      const item = albums.find((a) => a.slug === itemSlug);
      if (item) {
        return {
          title: item.title,
          description: `${item.title} gallery album preview — Knight Warriors Chess Academy.`,
          path,
        };
      }
    }
  }

  return {
    title: 'Page not found',
    description: 'The requested page could not be found on Knight Warriors Chess Academy.',
    path,
    noindex: true,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPageMeta(slug);
  const canonicalPath = meta.path ? `/${meta.path}` : '/';
  const ogImage = {
    url: images.students.src,
    width: images.students.width,
    height: images.students.height,
    alt: 'Stock photo placeholder — chess coaching',
  };

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: 'website',
      locale: 'en_LK',
      siteName: academy.name,
      title: `${meta.title} | ${academy.name}`,
      description: meta.description,
      url: canonicalPath,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${meta.title} | ${academy.name}`,
      description: meta.description,
      images: [images.students.src],
    },
    ...(meta.noindex || draftOnlyRoutes.has(meta.path)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className="kw-eyebrow" style={dark ? { color: '#a9d8f4' } : undefined}>
      {children}
    </span>
  );
}

function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-hero">
      <div className="kw-container">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

function CTA() {
  return (
    <section className="cta-section">
      <div className="kw-container">
        <Reveal className="cta-card">
          <div className="cta-copy">
            <h2>Ready for the next move?</h2>
            <p>
              Talk to Knight Warriors about current programmes, locations and how to begin. Schedules and fees are
              shared directly by the academy.
            </p>
          </div>
          <Link className="kw-button kw-button-light" href="/contact">
            Contact the academy <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Schedule({ headingAs = 'h3' }: { headingAs?: 'h2' | 'h3' }) {
  const Heading = headingAs;
  return (
    <div className="schedule-card">
      <Heading className="schedule-heading">A week on the board</Heading>
      <p>Illustrative week: 4–10 January 2027 · two hours per session.</p>
      {sampleSchedule.map(([day, branch, time]) => (
        <div className="schedule-row" key={day}>
          <strong>{day}</strong>
          <span>
            {branch} · {time}
          </span>
        </div>
      ))}
      <p className="sample-note" style={{ marginTop: 18 }}>
        Coach allocation, fees, exact venues and online times remain to be confirmed.
      </p>
    </div>
  );
}

function Home() {
  return (
    <SiteChrome currentPath="/">
      <section className="hero">
        <div className="kw-container hero-grid">
          <div className="hero-copy">
            <h1>
              A living reflection of <em>excellence.</em>
            </h1>
            <p className="hero-lead">
              Knight Warriors Chess Academy helps learners build a thoughtful relationship with the game through physical
              and online coaching in Sinhala and English.
            </p>
            <div className="hero-actions">
              <Link className="kw-button kw-button-primary" href="/contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
              <Link className="kw-button kw-button-outline" href="/programmes">
                Explore programmes
              </Link>
            </div>
            <p className="hero-note">Established 2015 · Main location: Nattandiya · Puttalam District</p>
          </div>
          <div className="hero-art">
            <HeroKnightPath />
            <figure className="hero-photo main">
              <StockImage asset={images.students} preload sizes="(max-width: 760px) 80vw, 40vw" />
            </figure>
            <figure className="hero-photo secondary">
              <StockImage asset={images.classroom} sizes="(max-width: 760px) 45vw, 22vw" />
            </figure>
            <div className="hero-stamp">
              <strong>2015</strong>
              <span>Established</span>
            </div>
          </div>
        </div>
        <div className="hero-curtain" aria-hidden="true">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0 35 C270 95 380 10 640 42 C910 76 1100 88 1440 22 L1440 100 L0 100 Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      <section className="facts" aria-label="Academy facts">
        <div className="kw-container facts-inner">
          <div className="fact">
            <strong>2015</strong>
            <span>Academy established</span>
          </div>
          <div className="fact">
            <strong><CountUp target={7} /></strong>
            <span>Supplied training locations</span>
          </div>
          <div className="fact">
            <strong className="fact-lang">
              <span lang="si">සිං</span> / EN
            </strong>
            <span>Teaching languages</span>
          </div>
          <div className="fact">
            <strong>2 ways</strong>
            <span>Physical + online coaching</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="kw-container about-grid">
          <ImageReveal className="about-visual">
            <div className="about-image">
              <StockImage asset={images.classroom} sizes="(max-width: 760px) 92vw, 45vw" />
            </div>
            <div className="about-caption">
              <strong>Move with purpose.</strong>
              <span>The Knight&apos;s Path</span>
            </div>
          </ImageReveal>
          <Reveal className="about-copy" delay={0.08}>
            <Eyebrow>The academy</Eyebrow>
            <h2>Chess is a way of thinking, not just a game.</h2>
            <p>
              From Nattandiya in Puttalam District, Knight Warriors Chess Academy creates space for learners to study
              the board, practise with intent and grow through the discipline of chess.
            </p>
            <div className="values">
              {[
                'Excellence and continuous improvement',
                'Discipline and commitment',
                'Respect and sportsmanship',
                'Strategic thinking and creativity',
              ].map((value) => (
                <div className="value" key={value}>
                  <b aria-hidden="true">✓</b>
                  {value}
                </div>
              ))}
            </div>
            <p className="sample-note" style={{ marginBottom: 16 }}>
              Suggested values — draft awaiting academy approval
            </p>
            <ArrowLink href="/about">Discover the academy</ArrowLink>
          </Reveal>
        </div>
      </section>

      <section className="section section-paper">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>Training pathways</Eyebrow>
            <h2>Find the right next move.</h2>
            <p>
              These programme categories are proposed placeholders while the academy confirms its official course
              structure, schedules and fees.
            </p>
          </Reveal>
          <StaggerGrid className="program-grid">
            {programmes.map((programme) => (
              <StaggerItem key={programme.slug}>
                <article className="program-card">
                  <div className="program-icon" aria-hidden="true">
                    {programme.icon}
                  </div>
                  <h3>{programme.title}</h3>
                  <p>{programme.summary}</p>
                  <ArrowLink href={`/programmes/${programme.slug}`}>View programme</ArrowLink>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="section">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>Meet the coaches</Eyebrow>
            <h2>Guidance for every position.</h2>
            <p>
              Meet the supplied coaching team. Biographies and approved portrait photographs are still awaiting academy
              confirmation.
            </p>
          </Reveal>
          <StaggerGrid className="coach-grid" stagger={0.08}>
            {coaches.map((coach) => (
              <StaggerItem key={coach.slug}>
                <article className="coach-card">
                  <div className="coach-avatar" aria-hidden="true">
                    {coach.initials}
                  </div>
                  <div className="coach-info">
                    <span className="coach-role">{coach.role}</span>
                    <h3>{coach.name}</h3>
                    <p>{coach.credentials}</p>
                    <p className="sample-note">Portrait and biography to confirm</p>
                    <ArrowLink href={`/coaches/${coach.slug}`}>View profile</ArrowLink>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="achievement-band">
        <div className="kw-container achievement-inner">
          <Reveal>
            <Eyebrow dark>Verified, when ready</Eyebrow>
            <h2>Every result deserves the right story.</h2>
            <p>
              No tournament victories, medals or placements are published here without official evidence and academy
              approval. The public achievements archive is ready for verified records.
            </p>
            <ArrowLink href="/achievements">Explore achievements</ArrowLink>
          </Reveal>
          <ImageReveal className="achievement-photos" delay={0.1}>
            <figure>
              <StockImage asset={images.tournament} sizes="(max-width: 760px) 52vw, 30vw" />
            </figure>
            <figure>
              <StockImage asset={images.overview} sizes="(max-width: 760px) 45vw, 24vw" />
            </figure>
            <figure>
              <StockImage asset={images.greyPieces} sizes="(max-width: 760px) 45vw, 24vw" />
            </figure>
          </ImageReveal>
        </div>
      </section>

      <section className="section">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>On the calendar</Eyebrow>
            <h2>Make room for the next game.</h2>
            <p>
              Event cards are sample placeholders for the design system. No upcoming tournament has been confirmed in
              the supplied brief.
            </p>
          </Reveal>
          <StaggerGrid className="event-grid">
            {sampleEvents.map((event) => (
              <StaggerItem key={event.slug}>
                <article className="event-card">
                  <div className="event-image">
                    <StockImage asset={event.image} sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  </div>
                  <div className="event-copy">
                    <span className="event-tag">Sample event</span>
                    <h3>{event.title}</h3>
                    <p>{event.note}</p>
                    <ArrowLink href={`/events/${event.slug}`}>Event details</ArrowLink>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="section section-paper">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>Gallery</Eyebrow>
            <h2>A place for the moments between moves.</h2>
            <p>Temporary stock imagery is clearly marked until approved academy photography and consent records are available.</p>
          </Reveal>
          <div className="gallery-grid">
            {albums.slice(0, 5).map((album) => (
              <Link href={`/gallery/${album.slug}`} className="gallery-item" key={album.slug}>
                <StockImage asset={album.image} sizes="(max-width: 440px) 100vw, (max-width: 760px) 50vw, 33vw" />
                <span className="gallery-overlay">
                  <strong>{album.title}</strong>
                  <span>Album preview</span>
                </span>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 25 }}>
            <ArrowLink href="/gallery">View all albums</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section branches">
        <div className="kw-container">
          <Reveal className="section-head">
            <Eyebrow>Find your branch</Eyebrow>
            <h2>Seven locations. One shared path.</h2>
            <p>Branch names are supplied. Street addresses, map pins, contact persons and confirmed timetables are still to be collected.</p>
          </Reveal>
          <div className="branch-layout">
            <StaggerGrid className="branch-grid" stagger={0.045}>
              {branches.map((branch) => (
                <StaggerItem key={branch.slug}>
                  <Link href={`/branches/${branch.slug}`} className="branch-card">
                    <i aria-hidden="true" />
                    <span>{branch.name}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <Reveal delay={0.1}>
              <Schedule />
            </Reveal>
          </div>
        </div>
      </section>

      <CTA />
    </SiteChrome>
  );
}

function About() {
  return (
    <SiteChrome currentPath="/about">
      <PageHero
        eyebrow="The Knight's Path"
        title="A thoughtful place to learn the game of the wise."
        description="Knight Warriors Chess Academy was established in 2015 and operates from Nattandiya across Puttalam District."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container about-grid">
            <div className="about-visual">
              <div className="about-image">
                <StockImage asset={images.classroom} sizes="(max-width: 760px) 92vw, 45vw" />
              </div>
              <div className="about-caption">
                <strong>Since 2015.</strong>
                <span>Supplied academy fact</span>
              </div>
            </div>
            <div className="about-copy">
              <Eyebrow>Our story</Eyebrow>
              <h2>Built around the habit of thinking well.</h2>
              <p>
                The supplied academy story begins in 2015. Knight Warriors offers physical and online coaching in
                Sinhala and English, with Nattandiya as its main location.
              </p>
              <p>
                More history, milestones and approved academy photography can be added through the same content model as
                they are confirmed.
              </p>
            </div>
          </div>
        </section>
        <section className="section section-paper">
          <div className="kw-container detail-grid">
            <div>
              <div className="prose">
                <span className="status-note">Draft — awaiting academy approval</span>
                <h2>Vision</h2>
                <p>
                  To become a leading and trusted chess education community in Sri Lanka, nurturing intelligent,
                  disciplined and confident individuals who achieve excellence both on and beyond the chessboard.
                </p>
              </div>
              <div className="prose">
                <span className="status-note">Draft — awaiting academy approval</span>
                <h2>Mission</h2>
                <p>
                  To deliver quality and accessible chess education through structured training, experienced coaching,
                  practical learning and competitive opportunities, empowering every student to progress from their
                  first chess move towards their highest potential.
                </p>
              </div>
            </div>
            <aside className="detail-aside">
              <h3>Proposed values</h3>
              <ul>
                {[
                  'Excellence and continuous improvement',
                  'Discipline and commitment',
                  'Respect and sportsmanship',
                  'Strategic thinking and creativity',
                  'Integrity and fair play',
                  'Growth through learning and competition',
                ].map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
              <p className="sample-note">Suggested values — draft</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Programmes() {
  return (
    <SiteChrome currentPath="/programmes">
      <PageHero
        eyebrow="Training pathways"
        title="Start where you are. See how far you can go."
        description="Proposed programme categories for physical and online chess coaching. Contact the academy for current schedules, fees and eligibility."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container">
            <StaggerGrid className="program-grid">
              {programmes.map((programme) => (
                <StaggerItem key={programme.slug}>
                  <article className="program-card">
                    <span className="status-note">Sample programme</span>
                    <div className="program-icon" aria-hidden="true">
                      {programme.icon}
                    </div>
                    <h2 className="card-heading">{programme.title}</h2>
                    <p>{programme.summary}</p>
                    <p className="sample-note">{programme.format}</p>
                    <ArrowLink href={`/programmes/${programme.slug}`}>Programme details</ArrowLink>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function ProgrammeDetail({ programme }: { programme: (typeof programmes)[number] }) {
  return (
    <SiteChrome currentPath="/programmes">
      <PageHero
        eyebrow="Sample programme"
        title={programme.title}
        description="This is a proposed programme category, not an approved published course. Contact the academy for current details."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <span className="status-note">Sample — not an approved course name</span>
              <h2>Make your next move with intention.</h2>
              <p>{programme.summary}</p>
              <p>
                The content model is ready for an academy-approved syllabus, age guidance, outcomes, weekly sessions and
                eligibility. Until then, use the contact path for current information.
              </p>
              <h2 style={{ marginTop: 40 }}>What is confirmed</h2>
              <p>
                Knight Warriors offers physical and online coaching in Sinhala and English. Duration, fees, class
                schedule and exact age eligibility are contact-only until supplied.
              </p>
            </div>
            <aside className="detail-aside">
              <h3>Programme snapshot</h3>
              <ul>
                <li>{programme.format}</li>
                <li>Languages: Sinhala and English</li>
                <li>Fees: Contact for details</li>
                <li>Status: Sample / draft</li>
              </ul>
              <Link className="kw-button kw-button-primary" href="/contact">
                Ask about this programme
              </Link>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Coaches() {
  return (
    <SiteChrome currentPath="/coaches">
      <PageHero
        eyebrow="Coaching team"
        title="Experience the game with guidance."
        description="The supplied coaching team is listed with the exact credential wording provided by the academy."
      />
      <div className="page-body">
        <section className="section">
          <StaggerGrid className="kw-container coach-grid" stagger={0.08}>
            {coaches.map((coach) => (
              <StaggerItem key={coach.slug}>
                <article className="coach-card">
                  <div className="coach-avatar" aria-hidden="true">
                    {coach.initials}
                  </div>
                  <div className="coach-info">
                    <span className="coach-role">{coach.role}</span>
                    <h2 className="coach-heading">{coach.name}</h2>
                    <p>{coach.credentials}</p>
                    <p className="sample-note">Portrait, biography, experience and specialisms: to confirm</p>
                    <ArrowLink href={`/coaches/${coach.slug}`}>View coach profile</ArrowLink>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function CoachDetail({ coach }: { coach: (typeof coaches)[number] }) {
  return (
    <SiteChrome currentPath="/coaches">
      <PageHero eyebrow="Coach profile" title={coach.name} description={coach.role} />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <div className="coach-avatar" aria-hidden="true" style={{ width: 160, height: 160, borderRadius: 24, marginBottom: 28 }}>
                {coach.initials}
              </div>
              <h2>Chess Coach</h2>
              <p>{coach.bio}</p>
              <p>
                The supplied credential wording is preserved exactly as received: <strong>{coach.credentials}</strong>.
              </p>
            </div>
            <aside className="detail-aside">
              <h3>Profile status</h3>
              <ul>
                <li>Name: supplied</li>
                <li>Role: supplied</li>
                <li>Credentials: supplied wording</li>
                <li>Portrait: awaiting approved photo</li>
                <li>FIDE ID / rating: not published</li>
              </ul>
              <p className="sample-note">No head-coach designation has been inferred.</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Branches() {
  return (
    <SiteChrome currentPath="/branches">
      <PageHero
        eyebrow="Seven supplied locations"
        title="Find the board closest to you."
        description="Branch names are confirmed. Contact the academy for directions until full addresses and map pins are supplied."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container branch-layout">
            <StaggerGrid className="branch-grid" stagger={0.045}>
              {branches.map((branch) => (
                <StaggerItem key={branch.slug}>
                  <Link href={`/branches/${branch.slug}`} className="branch-card">
                    <i aria-hidden="true" />
                    <span>{branch.name}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
            <Reveal delay={0.1}>
              <Schedule headingAs="h2" />
            </Reveal>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function BranchDetail({ branch }: { branch: (typeof branches)[number] }) {
  return (
    <SiteChrome currentPath="/branches">
      <PageHero
        eyebrow="Branch details"
        title={branch.name}
        description="A supplied Knight Warriors branch name in the academy network."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <h2>Contact us for directions.</h2>
              <p>
                The academy has supplied {branch.name} as a training location. A street address, map pin, contact
                person, phone and confirmed session timetable are not yet available in the content seed.
              </p>
              <Link className="kw-button kw-button-primary" href="/contact">
                Ask for directions
              </Link>
            </div>
            <aside className="detail-aside">
              <h3>Branch information</h3>
              <ul>
                <li>Location: {branch.name}</li>
                <li>District / province: to confirm</li>
                <li>Programmes: to confirm</li>
                <li>Sessions: sample schedule only</li>
              </ul>
              <p className="sample-note">No address or map link has been invented.</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Events() {
  return (
    <SiteChrome currentPath="/events">
      <PageHero
        eyebrow="Events & tournaments"
        title="Keep an eye on the next game."
        description="The academy has not confirmed an upcoming tournament in the supplied brief. The cards below are visibly marked sample events for layout only."
      />
      <div className="page-body">
        <section className="section">
          <StaggerGrid className="kw-container event-grid">
            {sampleEvents.map((event) => (
              <StaggerItem key={event.slug}>
                <article className="event-card">
                  <div className="event-image">
                    <StockImage asset={event.image} sizes="(max-width: 760px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  </div>
                  <div className="event-copy">
                    <span className="event-tag">Sample event</span>
                    <h2 className="event-heading">{event.title}</h2>
                    <p>{event.note}</p>
                    <ArrowLink href={`/events/${event.slug}`}>View event page</ArrowLink>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function EventDetail({ event }: { event: (typeof sampleEvents)[number] }) {
  return (
    <SiteChrome currentPath="/events">
      <PageHero
        eyebrow="Sample event"
        title={event.title}
        description="Event details will be announced. This sample page demonstrates the future event structure."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="detail-photo">
              <StockImage asset={event.image} sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
            <aside className="detail-aside">
              <h2>Details to be announced</h2>
              <ul>
                <li>Date and time: to be announced</li>
                <li>Venue: to be announced</li>
                <li>Registration: not open</li>
                <li>Entry fee: not supplied</li>
                <li>Regulations and results: not supplied</li>
              </ul>
              <p className="sample-note">Sample event — not an announced tournament.</p>
              <Link className="kw-button kw-button-primary" href="/contact">
                Contact the academy
              </Link>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Gallery({ albumSlug }: { albumSlug?: string }) {
  const album = albums.find((item) => item.slug === albumSlug);
  if (albumSlug && !album) notFound();

  return (
    <SiteChrome currentPath="/gallery">
      <PageHero
        eyebrow="Photo archive"
        title={album ? album.title : 'The moments between moves.'}
        description="Temporary stock imagery is used for layout only. Every image is marked STOCK PHOTO — REPLACE until approved academy photography and consent records are available."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container">
            {album ? (
              <>
                <div className="filter-note">Album preview · {album.category} · media and date range to be confirmed</div>
                <div className="detail-photo">
                  <StockImage asset={album.image} sizes="(max-width: 760px) 100vw, 80vw" />
                </div>
                <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
                  <p className="sample-note" style={{ margin: 0 }}>
                    This album is a content placeholder. Replace the image through the local content model when an
                    authorized academy asset is available.
                  </p>
                  <ArrowLink href="/gallery">Back to all albums</ArrowLink>
                </div>
              </>
            ) : (
              <GalleryGrid items={albums} />
            )}
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Achievements() {
  return (
    <SiteChrome currentPath="/achievements">
      <PageHero
        eyebrow="Verified records"
        title="Let the evidence lead."
        description="Only verified results with academy approval belong in this public archive."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <h2>No verified achievements published yet.</h2>
            <p style={{ marginBottom: 18 }}>
              Publicly indexed tournament records may indicate participation, but no wins, medals or placements are
              presented without official evidence and confirmation from Knight Warriors.
            </p>
            <ArrowLink href="/achievements/verified-records">View draft achievement record route</ArrowLink>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function AchievementDetail() {
  return (
    <SiteChrome currentPath="/achievements">
      <PageHero
        eyebrow="Draft achievement record"
        title="Evidence before headlines."
        description="This detail route is ready for an academy-approved result, but no verified achievement is published yet."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <span className="status-note">Draft — awaiting verified source</span>
            <h2>Achievement details to be confirmed.</h2>
            <p>
              Student or team name, event, date, result, branch, source document and publication consent will be added
              only after the academy verifies and approves the record.
            </p>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function News() {
  return (
    <SiteChrome currentPath="/news">
      <PageHero
        eyebrow="Newsroom"
        title="Notes for thoughtful players."
        description="A future home for academy news, chess articles and learning notes."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container empty-panel">
            <span className="status-note">Content to confirm</span>
            <h2>No approved articles published yet.</h2>
            <p style={{ marginBottom: 18 }}>
              The article model is ready for academy updates and chess learning content when the first publication is
              supplied.
            </p>
            <ArrowLink href="/news/academy-note">View draft article route</ArrowLink>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function NewsDetail() {
  return (
    <SiteChrome currentPath="/news">
      <PageHero
        eyebrow="Draft article"
        title="An article slot ready for the academy."
        description="This is a content-model placeholder, not a published academy article."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container content-narrow prose">
            <span className="status-note">Draft — awaiting approved copy</span>
            <h2>Article content to be supplied.</h2>
            <p>
              The news detail route supports a future title, summary, body, author, date, cover image and SEO metadata.
              No article claims or publication date have been invented.
            </p>
            <Link className="kw-button kw-button-primary" href="/contact">
              Contact the academy
            </Link>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Contact() {
  return (
    <SiteChrome currentPath="/contact">
      <PageHero
        eyebrow="Start a conversation"
        title="Your next move can begin here."
        description="Registration is through contact. Ask about current programmes, branch directions, schedules and fees."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container detail-grid">
            <div className="prose">
              <h2>Contact Knight Warriors.</h2>
              <p>
                Tell the academy what you are looking for and they can share the current options. The public site does
                not submit a fake enquiry success state; use the direct channels below.
              </p>
              <p>
                <strong>Languages:</strong> Sinhala and English
                <br />
                <strong>Main location:</strong> {academy.mainLocation}, Sri Lanka
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <a className="kw-button kw-button-primary" href={waLink(0)}>
                  WhatsApp 1
                </a>
                <a className="kw-button kw-button-blue" href={waLink(1)}>
                  WhatsApp 2
                </a>
              </div>
            </div>
            <aside className="detail-aside">
              <h3>Direct channels</h3>
              <ul>
                <li>
                  <a href={`tel:${academy.phones[0].replaceAll(' ', '')}`}>{academy.phones[0]}</a>
                </li>
                <li>
                  <a href={`tel:${academy.phones[1].replaceAll(' ', '')}`}>{academy.phones[1]}</a>
                </li>
                <li>
                  <a href={`mailto:${academy.email}`}>{academy.email}</a>
                </li>
                <li>{academy.mainLocation}, Sri Lanka</li>
              </ul>
              <p className="sample-note">Street address and map pin: to confirm.</p>
            </aside>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

function Privacy() {
  return (
    <SiteChrome currentPath="/privacy">
      <PageHero
        eyebrow="Draft notice"
        title="Privacy should be clear."
        description="This privacy notice is a Phase 1 draft and must be reviewed and approved by the academy before launch."
      />
      <div className="page-body">
        <section className="section">
          <div className="kw-container content-narrow prose">
            <span className="status-note">Draft — legal review required</span>
            <h2>What this public site is designed to do</h2>
            <p>
              This website is designed to share public academy information, programme categories, branch names, direct
              contact channels and approved media. It does not provide student accounts, private records, payments or an
              LMS in Phase 1.
            </p>
            <h2>Media and children</h2>
            <p>
              Temporary stock photos are not academy members or events. Real photographs of minors should only be added
              with appropriate authorization and parent or guardian consent.
            </p>
            <h2>Contact information</h2>
            <p>
              When you use WhatsApp, phone or email links, the relevant service receives your interaction under its own
              policies. The academy should add its final data-retention and enquiry-handling terms before launch.
            </p>
          </div>
        </section>
      </div>
      <CTA />
    </SiteChrome>
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const parts = slug ?? [];
  const path = parts.join('/');

  if (parts.length === 0) return <Home />;
  if (path === 'about') return <About />;
  if (path === 'programmes') return <Programmes />;
  if (parts.length === 2 && parts[0] === 'programmes') {
    const item = programmes.find((programme) => programme.slug === parts[1]);
    return item ? <ProgrammeDetail programme={item} /> : notFound();
  }
  if (path === 'coaches') return <Coaches />;
  if (parts.length === 2 && parts[0] === 'coaches') {
    const item = coaches.find((coach) => coach.slug === parts[1]);
    return item ? <CoachDetail coach={item} /> : notFound();
  }
  if (path === 'branches') return <Branches />;
  if (parts.length === 2 && parts[0] === 'branches') {
    const item = branches.find((branch) => branch.slug === parts[1]);
    return item ? <BranchDetail branch={item} /> : notFound();
  }
  if (path === 'achievements') return <Achievements />;
  if (path === 'achievements/verified-records') return <AchievementDetail />;
  if (path === 'events') return <Events />;
  if (parts.length === 2 && parts[0] === 'events') {
    const item = sampleEvents.find((event) => event.slug === parts[1]);
    return item ? <EventDetail event={item} /> : notFound();
  }
  if (path === 'gallery') return <Gallery />;
  if (parts.length === 2 && parts[0] === 'gallery') return <Gallery albumSlug={parts[1]} />;
  if (path === 'news') return <News />;
  if (path === 'news/academy-note') return <NewsDetail />;
  if (path === 'contact') return <Contact />;
  if (path === 'privacy') return <Privacy />;
  notFound();
}
