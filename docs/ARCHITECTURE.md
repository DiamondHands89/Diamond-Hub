# Diamond Classroom: backend architecture

This is the framework behind Diamond Classroom, the teacher marketplace in Education. It covers
accounts, teacher verification, classes and enrollment, payments, scheduling and video, and
messaging. **It is built but not live**: every service stays switched off until its keys are added,
and the website keeps running in test mode (everything saved in the browser) until then.

## The pieces

```mermaid
flowchart LR
  subgraph Browser["dhentertainment.app (static site)"]
    UI[Diamond Hub pages] --> BJS[js/backend.js]
  end
  BJS -- "sign in, live reads" --> SB[(Supabase<br/>Postgres + Auth + Storage)]
  BJS -- "/api/v1/*" --> API[Netlify Function<br/>netlify/functions/api.mjs]
  API --> SB
  API --> Stripe[Stripe<br/>Billing · Connect · Identity]
  API --> Checkr[Checkr<br/>background checks]
  API --> Video[Daily<br/>video rooms]
  API --> Email[Resend<br/>email]
  Stripe -- webhook --> SW[stripe-webhook.mjs] --> SB
  Checkr -- webhook --> CW[checkr-webhook.mjs] --> SB
```

| Need | Service | Why |
| --- | --- | --- |
| Database, sign-in, file storage | **Supabase** (Postgres) | Row-level security enforces privacy in the database itself; built-in email sign-in and password reset; private storage buckets for teacher documents |
| Server code | **Netlify Functions** | Same host as the site and the AI tutor; no servers to run |
| Subscriptions | **Stripe Billing** | Hosted checkout and a customer portal for plan changes and cancellations |
| Paying teachers | **Stripe Connect (Express)** | Families pay once; Stripe sends the teacher their share and Diamond Hub its fee; Stripe handles teacher tax forms (1099-K) |
| Identity checks | **Stripe Identity** | Photo ID plus a live selfie |
| Background checks | **Checkr** | FCRA-compliant consent, reports and adverse-action process |
| Video | **Daily** (swappable) | Private rooms that open shortly before class; one-time join passes |
| Email | **Resend** (swappable) | Notifications only; messages themselves stay on Diamond Hub |

Each outside service sits behind one function in `netlify/lib/services.mjs`, so swapping a vendor
means changing one file.

## Code map

```
supabase/migrations/…_diamond_classroom.sql   tables, access rules, enrollment logic
supabase/tests/                               database tests (run on a throwaway Postgres)
netlify/functions/api.mjs                     the API at /api/v1/*
netlify/functions/stripe-webhook.mjs          Stripe events → database
netlify/functions/checkr-webhook.mjs          Checkr results → database
netlify/lib/core.mjs                          config, feature switches, validation, routing
netlify/lib/rules.mjs                         pricing, refunds, message safety, scheduling (pure, unit-tested)
netlify/lib/services.mjs                      Supabase, Stripe, Checkr, video, email
netlify/lib/routes/*.mjs                      endpoints by area
js/backend.js                                 browser client: sign-in + typed API calls
tests/backend/                                server tests (npm test)
.env.example                                  every setting the server reads
```

## Data model

```mermaid
erDiagram
  profiles ||--o{ household_members : "belongs to"
  households ||--o{ household_members : has
  households ||--o{ students : has
  households ||--o| subscriptions : pays
  profiles ||--o| teachers : "may be"
  teachers ||--o{ teacher_checks : "must pass"
  teachers ||--o| teacher_payouts : "paid via"
  teachers ||--o{ classes : teaches
  classes ||--o{ class_sessions : meets
  classes ||--o{ enrollments : has
  students ||--o{ enrollments : in
  enrollments |o--o| contract_signatures : "signed with"
  teachers ||--o{ tutoring_sessions : tutors
  students ||--o{ tutoring_sessions : books
  threads ||--o{ messages : contains
  households ||--o{ threads : in
  teachers ||--o{ threads : in
```

- **People.** Everyone signs up as a parent with a household. Parents add students. Children under 13
  never have their own login. Students 13 and older can get one through a parent's invitation, linked
  by the invited email address.
- **Teachers.** Applying creates a teacher row with status `applied` and five checks: identity,
  background, credential, child-safety training and sample lesson. Only an admin can approve, and
  only when all five have passed. Payout details live in a separate private table.
- **Classes.** Teachers save drafts freely. The database refuses to publish unless the teacher is
  approved, and refuses to shrink a class below its current enrollment.

## Who can see what

Enforced by row-level security in Postgres, so it holds no matter which client asks. The rules are
tested in `supabase/tests/classroom.test.sql`.

| Data | Visible to |
| --- | --- |
| Approved teacher profiles, published classes, seat counts | Everyone |
| A student's record | Their parents; the student (if they have a login); teachers who teach or tutor them (dropped students disappear again) |
| Enrollments and signed contracts | The family and the class's teacher |
| Tutoring sessions | The family and the teacher |
| Messages | The teacher, every parent in the household, and the student (if they have a login) |
| Teacher checks and payout status | The teacher and admins |
| Audit log, webhook records | Server only |

Nobody can change their own role or approve themselves; database triggers block it.

## How the main flows work

**Subscribing.** A parent chooses a plan → `POST /billing/checkout` → Stripe Checkout → the webhook
`customer.subscription.*` writes `subscriptions`. Plan changes and cancellations go through Stripe's
customer portal (`POST /billing/portal`).

**Enrolling.** `GET /classes/:id` returns the class and, for contract classes, a hash of the exact
contract text. The parent signs, and `POST /enrollments` calls the database function
`enroll_student()`. In one locked transaction, that function checks:
- that the caller is the student's parent and the household has an active subscription
- that a parent signed the current version of the contract, recording the signature, terms, IP and time

It then enrolls the student, or waitlists them if the class is full. Dropping a class
(`drop_enrollment()`) automatically moves the first waitlisted student into the seat.

**Private tutoring.**
1. A family requests a time (`POST /tutoring`). The price is calculated on the server from the teacher's rate.
2. The teacher accepts. The server creates a Stripe payment that sends the teacher their share and
   Diamond Hub its fee. Accepting requires finished payout setup.
3. The family pays with Stripe's payment form.
4. The `payment_intent.succeeded` webhook marks the session paid and creates its video room.

Cancellation rule (`rules.mjs → refundFor`): if the teacher cancels, the family gets a full refund.
If the family cancels at least `TUTORING_CANCEL_WINDOW_HOURS` (default 24) ahead, they get a full
refund. If they cancel later, they get no refund.

**Becoming a teacher.**
1. `POST /teacher/apply`.
2. Identity: a Stripe Identity link, with the result arriving by webhook.
3. Background check: Checkr emails the teacher its consent form. A "clear" result passes
   automatically; anything else goes to an admin.
4. Credential, training certificate and sample lesson: the teacher uploads them to the private
   `teacher-documents` storage bucket and an admin reviews them.
5. Payouts: Stripe Connect onboarding.
6. An admin approves (`POST /admin/teachers/:id/approve`), which requires every check to have passed.

**Live classes.** `POST /classes/:id/sessions` builds the calendar from the class's meeting rule,
converting each local meeting time to UTC so daylight-saving changes are handled. `POST
/sessions/:id/join` issues a one-time video pass. It only works for the teacher or an enrolled
family, and only from 15 minutes before start.

**Messaging.** Parents can message approved teachers. Teachers can only start conversations with
families they already teach or tutor. Messages with email addresses, phone numbers, outside links or
other apps are refused, to keep conversations where parents can see them. Messages with worrying
phrases are delivered but flagged for admin review (`GET /admin/flagged-messages`). Email
notifications say only that a message arrived, never what it says.

## API reference

All endpoints are under `/api/v1`. Send `Authorization: Bearer <Supabase access token>`.
`js/backend.js` wraps every endpoint.

| Area | Endpoints |
| --- | --- |
| Status | `GET /status` (which services are connected) |
| Account | `GET /me` · `POST /students` · `PATCH /students/:id` · `DELETE /students/:id` · `POST /students/:id/login` |
| Teachers | `POST /teacher/apply` · `PATCH /teacher/profile` · `GET /teacher/checks` · `POST /teacher/checks/identity` · `POST /teacher/checks/background` · `POST /teacher/checks/:kind/submit` · `POST /teacher/payouts/onboard` · `GET /teacher/dashboard` |
| Classes | `GET /classes` · `GET /classes/:id` · `POST /classes` · `PATCH /classes/:id` · `POST /classes/:id/publish` · `POST /classes/:id/sessions` · `GET /classes/:id/roster` · `POST /sessions/:id/join` |
| Enrollment | `POST /enrollments` · `DELETE /enrollments/:id` |
| Billing | `POST /billing/checkout` · `POST /billing/portal` |
| Tutoring | `POST /tutoring` · `POST /tutoring/:id/accept` · `GET /tutoring/:id/payment` · `POST /tutoring/:id/decline` · `POST /tutoring/:id/cancel` · `POST /tutoring/:id/complete` |
| Messages | `GET /threads` · `POST /threads` · `GET /threads/:id/messages` · `POST /threads/:id/messages` |
| Admin | `GET /admin/teachers` · `POST /admin/teachers/:id/checks/:kind` · `POST /admin/teachers/:id/approve` · `POST /admin/teachers/:id/suspend` · `GET /admin/flagged-messages` |
| Webhooks | `POST /api/webhooks/stripe` · `POST /api/webhooks/checkr` |

## Connecting the site

The current pages use `js/edu/classroom.js` (browser storage). At launch, swap each method for the
matching API call in `js/backend.js`:

| Test mode (`Classroom.…`) | Live (`Api.…`) |
| --- | --- |
| `subscribe(plan)` | `checkout(plan)` → redirect to the returned URL |
| `enroll(teacher, class, …)` | `enroll(classId, studentId, { signerName, termsSha256 })` |
| `drop(…)` | `drop(enrollmentId)` |
| `requestTutoring(req)` | `requestTutoring({ teacherId, studentId, startsAt, minutes, notes })` |
| `saveTeacher(profile)` | `teacher.apply(…)` / `teacher.update(…)` + `teacher.createClass(…)` |
| `allTeachers()` (samples) | `classes()` and approved teacher profiles |

New pages that still need to be built: sign-in and sign-up, a parent dashboard (students, plan,
messages), a teacher dashboard (verification steps, roster, tutoring requests, calendar), the
message inbox, and an admin review screen. They will call the endpoints above.

## Testing

- `npm test` runs the server unit tests (pricing, refunds, message safety, time zones and the class
  calendar, routing, and "not live yet" behavior).
- `npm run test:db` creates a throwaway local PostgreSQL, applies the migration, and runs the access
  and enrollment tests: privacy between families, teacher visibility, contract signatures, seat
  limits and waitlists, publish and approval guards, subscription checks, messaging visibility and
  student invites.

## Compliance and safety (must be in place before families sign up)

- **COPPA (children under 13):** you need verifiable parental consent before collecting a child's
  data. The schema records consent per student, but the sign-up flow must also verify the adult
  (for example, a small card authorization through Stripe, or an ID check), and you need a
  children's privacy notice. Children under 13 never get their own login.
- **FERPA and state student-privacy laws:** these apply when working with schools. Sign data-privacy
  agreements with districts, don't sell or advertise on student data, and keep ads off student
  learning pages for school accounts.
- **FCRA (background checks):** Checkr handles consent and disclosure. If a report leads you to turn
  a teacher down, use Checkr's adverse-action workflow (pre-adverse notice, waiting period, final
  notice).
- **Payments:** card data never touches Diamond Hub (Stripe handles it, PCI SAQ-A). Stripe Connect
  collects teacher tax information.
- **Recording classes:** decide whether to record sessions with minors. Recording helps resolve
  safety reports, but it needs consent notices and a retention limit. It's off in the current code.
- **Mandatory reporting:** write a procedure for flagged messages and safety reports, including when
  to contact law enforcement or child protective services.
- **Data retention:** decide how long to keep messages, signatures and audit logs, and how families
  can export or delete their data.

## Launch checklist

1. Create a Supabase project. Run the migration (`supabase db push`, or paste the SQL into the SQL
   editor). Create a private storage bucket `teacher-documents` with a policy so each teacher can
   upload only to the folder named after their own user id. Make yourself an admin with
   `update profiles set role = 'admin' where id = '<your user id>'`.
2. Set up Stripe:
   - Create the two Diamond Classroom prices.
   - Enable Connect (Express) and Identity.
   - Add the webhook at `/api/webhooks/stripe` with events for subscriptions, payment intents,
     `account.updated` and identity verification sessions, including Connect events.
3. Open a Checkr account, choose a package, and add the webhook at `/api/webhooks/checkr`.
4. Create a Daily account and domain, and a Resend account with a verified sending domain.
5. Deploy to Netlify and add every variable from `.env.example`. `GET /api/v1/status` shows what's
   connected.
6. Build the sign-in, dashboard, inbox and admin pages, then switch `js/backend.js` to
   `enabled: true` and swap the Classroom calls (see "Connecting the site").
7. Write the terms of service, privacy policy (including COPPA), teacher agreement, refund policy and
   safety procedures. Have a lawyer review them before launch.

## Decisions still open

- How classroom teachers are paid from subscription revenue (for example, a monthly pool split by
  enrolled students, or a fixed amount per student per month).
- Final subscription prices and the tutoring fee.
- Whether Agent Diamond Hands is included with Diamond Classroom or stays a Diamond Pass feature.
- Recording policy for live sessions.
