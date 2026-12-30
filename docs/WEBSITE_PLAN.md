# Knight Warriors Chess Academy — Website Plan

## 1. Product goal

Create the official, responsive public website for Knight Warriors Chess Academy. It should communicate the academy's identity, training options, coaching team, branch network, achievements and events, while creating a clear path for parents/students to contact the academy and enquire about enrolment.

The public website comes first. A separate LMS and academy-management experience will follow in later phases.

## 2. Sitemap

### Public website

- `/` — Home
- `/about` — Academy story, vision, mission, values and milestones
- `/programmes` — Programme overview
- `/programmes/[slug]` — Individual programme details
- `/coaches` — Coaching team
- `/coaches/[slug]` — Coach profile
- `/branches` — Branch directory and timetable
- `/branches/[slug]` — Branch details, location and sessions
- `/achievements` — Verified student/team achievements
- `/achievements/[slug]` — Achievement detail
- `/events` — Upcoming events and past-event archive
- `/events/[slug]` — Event details, rules, registration and results
- `/gallery` — Album index and filters
- `/gallery/[albumSlug]` — Album detail / media viewer
- `/news` — News and chess articles
- `/news/[slug]` — Article detail
- `/contact` — Contact channels and enquiry instructions
- `/privacy` — Privacy notice (draft required before launch)

### Later authenticated areas

- `/admin` — Content/academy management (Phase 2)
- `/learn` or `learn.` subdomain — Student learning platform (Phase 3)
- Student, parent/guardian, coach, branch-admin and super-admin areas.

Do not expose private student records through public routes.

## 3. Homepage section order

1. Header/navigation with academy logo, language option and enrolment CTA.
2. Hero: “Think beyond the board.”, supplied tagline, primary/secondary CTA and real-photo-led visual.
3. Quick facts: Established 2015, seven supplied training locations, Sinhala & English, online + in-person coaching.
4. Academy introduction and proposed values.
5. Training programme cards (sample categories until approved).
6. Coaching team profiles.
7. Achievement feature / verified highlights.
8. Upcoming events preview.
9. Gallery album previews.
10. Branch finder and sample weekly timetable.
11. Enrolment/contact CTA.
12. Footer with phone, WhatsApp, email, navigation and location.

## 4. Page content requirements

### About

- Established year: 2015 (supplied by academy).
- Main operating area: Puttalam District; Nattandiya is the supplied main location.
- Branch network: Nattandiya, Dankotuwa, Kirimatiyana, Botalegama, Mahawewa, Lunuwila, Negombo.
- Tagline: “A Living Reflection of Excellence in the Game of the Wise.”
- Vision and mission: use the draft text from `CONTENT_SEED.md`, but label it draft until the academy approves it.
- Timeline: create milestones as data entries; do not invent dated events. Use 2015 “Academy established” and leave later milestones empty until supplied.

### Programmes

Initial placeholder categories:

- Beginner Chess Programme
- Intermediate Chess Programme
- Advanced Chess Programme
- Individual Coaching
- Online Chess Coaching
- Tournament Practice / Preparation

Each programme model should support: title, slug, summary, skill level, age guidance (optional), language, format (physical/online/hybrid), duration, weekly sessions, syllabus, outcomes, eligibility, fees display state, CTA, cover image and published/draft status.

Use “Contact for details” when duration, class fees or exact age eligibility are unknown. Do not invent fees.

### Coaches

Initial profiles:

- Hasantha Abeywardhana — Chess Coach — credential wording supplied: “DI Fide, NSC - SLSCA”.
- Nipun Basnayaka — Chess Coach — credential wording supplied: “Level I CFSL, NSC - SLSCA”.

Do not assign “Head Coach” to either profile unless the academy confirms it. Preserve the supplied credential wording until exact official certificate names are confirmed. Do not show FIDE IDs or ratings (academy requested not to include them).

Profile model should support portrait, role, bio, credentials, experience, specialisms, languages, coaching formats, gallery references and consent/publish flag.

### Branches

Initial list (names supplied; street addresses and Google Maps pins not yet supplied):

1. Nattandiya
2. Dankotuwa
3. Kirimatiyana
4. Botalegama
5. Mahawewa
6. Lunuwila
7. Negombo

Each branch model should support: name, slug, district/province, full address, map link/coordinates, contact person, phone, available programme levels, coaches, timetable and images. If address is missing, show the town only and CTA “Contact us for directions”.

### Events and tournaments

Event model should support: title, slug, event type, status (upcoming/ongoing/completed/postponed), start/end date, time, venue, branch, age categories, format, time control, entry fee, registration deadline, registration link, regulations file, organiser, results, gallery album and SEO metadata.

No upcoming tournament has been confirmed in this brief. Use “Event details will be announced” or a clearly labelled sample event in the design preview only.

### Achievements

Achievement model should support: student/team display name, category, event, date, result/placing, source URL or result sheet, photo, branch, description, consent flag and publication status.

Only publish verified results. Tournament participation must not be described as a medal or victory unless evidence confirms it.

### Gallery

Recommended albums:

- Achievements & Awards
- Events & Tournaments
- Training Sessions
- Coaches & Academy Team
- Branches & Academy Life
- Chess Camps & Workshops
- Online Training
- Our Journey Since 2015

Album model: title, slug, category, date range, location, description, cover image, media list, published status, photo credits and consent/rights status.

### Contact

- Phone / WhatsApp: +94 77 649 6570
- Phone / WhatsApp: 077 880 6029 (normalize to +94 77 880 6029 for links)
- Email: chess.knightwarriors@gmail.com
- Main location: Nattandiya
- Registration: Contact us.
- Languages: Sinhala and English.

The initial site may use WhatsApp click-to-chat, tel links and a mailto link. Do not create a fake enquiry form success state. Add a real form only when a backend or connected form destination is configured.

## 5. Sample timetable for layout only

Sample week: 4–10 January 2027. Each session: 2 hours. This is invented for UI demonstration and must be labelled “Sample schedule — confirm with academy” until the real schedule is approved.

| Day/date | Branch | Sample time |
|---|---|---|
| Mon 4 Jan | Nattandiya | 4:00–6:00 PM |
| Tue 5 Jan | Dankotuwa | 4:00–6:00 PM |
| Wed 6 Jan | Kirimatiyana | 4:00–6:00 PM |
| Thu 7 Jan | Botalegama | 4:00–6:00 PM |
| Fri 8 Jan | Mahawewa | 4:00–6:00 PM |
| Sat 9 Jan | Lunuwila | 9:00–11:00 AM |
| Sun 10 Jan | Negombo | 9:00–11:00 AM |

Do not imply the timetable is confirmed. Coach allocation, fees, exact venue and online class schedule remain unknown.

## 6. Reference-site inspiration (adapt, do not copy)

- Super Knights: structured branch schedules, training levels and clear coach/programme information.
- Silver Knights / chessacademy.com: trial/assessment pathway, parent-facing explanations, course pathways and event information.
- Chess Master Sri Lanka: individual programme pages with outcomes, curriculum, format and coach detail.
- Lanka Chess Academy: gallery/album structure is a useful inspiration, but the supplied live site could not be fully inspected by the research browser; do not claim its unverified features as facts.
- Caissa Chess: role-based student/parent/coach/admin model is useful for the future LMS, not a reason to overbuild Phase 1.

Do not copy page layouts, text, brand assets or source code. Create original components using the Knight Warriors brand.

## 7. Phase plan

### Phase 1 — Public website

- Design system and responsive UI.
- All public pages listed above.
- Local structured content data.
- Image/gallery rendering, albums and event archive.
- WhatsApp, phone and email CTAs.
- Sinhala/English-ready content architecture.
- SEO metadata, sitemap, robots, Open Graph and structured data where appropriate.
- Privacy and media-consent controls.

### Phase 2 — CMS / academy operations

- Secure authentication and role/permission model.
- Manage programmes, coaches, branches, schedules, news, gallery, events and achievements.
- Media upload and approval workflow.
- Draft/publish states and audit history.
- Branch-level access where needed.

### Phase 3 — LMS

- Student and parent/guardian profiles.
- Coach dashboard and class allocation.
- Attendance and learning progress.
- Syllabus, lessons, videos, assignments and quizzes.
- Daily puzzles (future configuration: default 10, adjustable up to 15, as previously requested).
- Game/PGN review and coach feedback.
- Tournament registration/results.
- Fees/payment records only after operational requirements are defined.

## 8. Acceptance checklist

- [ ] Looks polished at 320, 375, 768, 1024, 1366 and 1440 px widths.
- [ ] No horizontal overflow.
- [ ] Mobile menu works with mouse, touch and keyboard.
- [ ] All navigation links resolve to real pages/sections.
- [ ] WhatsApp, phone and email links use correct normalized values.
- [ ] All sample content is marked as sample/draft.
- [ ] Stock photos have local attribution metadata and are marked as placeholders.
- [ ] Real academy images can replace placeholders through content data/CMS without layout changes.
- [ ] Sinhala text uses a Sinhala-capable font and does not clip.
- [ ] Reduced-motion mode works.
- [ ] Images have meaningful alt text or are marked decorative.
- [ ] Lighthouse/Core Web Vitals are checked before release.
- [ ] No fake statistics, fake testimonials, unverified tournament results or fictional contact details.
