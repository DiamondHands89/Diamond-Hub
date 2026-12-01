-- Diamond Classroom: database schema (Supabase / PostgreSQL 15+).
--
-- Who can see what is enforced here with row-level security (RLS), so it holds no matter which
-- client asks. Browsers read through Supabase with the signed-in user's token; anything that
-- moves money, verifies a teacher or changes enrollment goes through the server API
-- (netlify/functions) or the security-definer functions at the bottom of this file.
--
-- Roles: parent (manages a household and its students), student (13+ may have their own login),
-- teacher, admin. Children under 13 never get their own account: a parent manages them (COPPA).

create extension if not exists pgcrypto;

/* ───────────────────────── people ───────────────────────── */

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  role        text not null default 'parent' check (role in ('parent', 'student', 'teacher', 'admin')),
  full_name   text not null default '' check (char_length(full_name) <= 120),
  created_at  timestamptz not null default now()
);

create table public.households (
  id                  uuid primary key default gen_random_uuid(),
  owner_id            uuid not null references public.profiles (id) on delete cascade,
  stripe_customer_id  text unique,
  created_at          timestamptz not null default now()
);

create table public.household_members (
  household_id  uuid not null references public.households (id) on delete cascade,
  profile_id    uuid not null references public.profiles (id) on delete cascade,
  role          text not null check (role in ('parent', 'student')),
  primary key (household_id, profile_id)
);

-- A learner. Managed by the household's parents. login_profile_id is set only for students 13+
-- who were given their own login by a parent.
create table public.students (
  id                uuid primary key default gen_random_uuid(),
  household_id      uuid not null references public.households (id) on delete cascade,
  first_name        text not null check (char_length(first_name) between 1 and 40),
  grade_level       text check (grade_level in ('K','1','2','3','4','5','6','7','8','9','10','11','12','adult')),
  birth_year        int check (birth_year between 1900 and 2100),
  login_profile_id  uuid unique references public.profiles (id) on delete set null,
  parental_consent_at  timestamptz not null,           -- COPPA: verifiable parental consent recorded at creation
  created_at        timestamptz not null default now()
);

/* ───────────────────────── teachers ───────────────────────── */

-- Public profile. Readable by everyone once approved.
create table public.teachers (
  id                     uuid primary key references public.profiles (id) on delete cascade,
  status                 text not null default 'applied'
                           check (status in ('applied', 'verifying', 'approved', 'suspended', 'rejected')),
  display_name           text not null check (char_length(display_name) between 1 and 80),
  headline               text not null default '' check (char_length(headline) <= 120),
  bio                    text not null default '' check (char_length(bio) <= 2000),
  teaching_style         text not null default '' check (char_length(teaching_style) <= 2000),
  location               text not null default '',
  timezone               text not null default 'America/New_York',
  years_teaching         int not null default 0 check (years_teaching between 0 and 70),
  languages              text[] not null default '{English}',
  subjects               text[] not null default '{}',
  levels                 text[] not null default '{}',
  credentials            text[] not null default '{}',
  tutoring_rate_cents    int check (tutoring_rate_cents between 1000 and 50000),   -- null = no tutoring
  tutoring_lengths       int[] not null default '{30,60}',
  tutoring_availability  text[] not null default '{}',
  approved_at            timestamptz,
  created_at             timestamptz not null default now()
);

-- Private payout data, kept apart from the public profile.
create table public.teacher_payouts (
  teacher_id         uuid primary key references public.teachers (id) on delete cascade,
  stripe_account_id  text unique,
  payouts_enabled    boolean not null default false,
  updated_at         timestamptz not null default now()
);

-- Every check a teacher must pass before approval. Written only by the server (webhooks and admins).
create table public.teacher_checks (
  teacher_id    uuid not null references public.teachers (id) on delete cascade,
  kind          text not null check (kind in ('identity', 'background', 'credential', 'child_safety_training', 'sample_lesson')),
  status        text not null default 'pending' check (status in ('pending', 'in_progress', 'needs_review', 'passed', 'failed', 'expired')),
  provider      text,
  provider_ref  text,
  notes         text,
  updated_at    timestamptz not null default now(),
  primary key (teacher_id, kind)
);

/* ───────────────────────── classes ───────────────────────── */

create table public.classes (
  id               uuid primary key default gen_random_uuid(),
  teacher_id       uuid not null references public.teachers (id) on delete cascade,
  course_id        text not null,                         -- id from js/edu/catalog.js
  title            text not null check (char_length(title) between 1 and 120),
  format           text not null check (format in ('live', 'hybrid', 'selfpaced')),
  schedule_text    text not null default '',
  meeting_rule     jsonb not null default '{}',           -- { "days": ["tue","thu"], "start": "16:00", "minutes": 50, "tz": "America/New_York" }
  starts_on        date not null,
  weeks            int not null default 18 check (weeks between 1 and 52),
  size_limit       int not null check (size_limit between 1 and 200),
  deadline_policy  jsonb not null default '{"policy":"grace","days":2,"penalty":10}',
  parent_level     text not null default 'none' check (parent_level in ('none', 'updates', 'meetings', 'contract')),
  contract_terms   text[] not null default '{}',
  ai_policy        text not null default 'on' check (ai_policy in ('on', 'hints', 'off')),
  status           text not null default 'draft' check (status in ('draft', 'published', 'closed', 'archived')),
  created_at       timestamptz not null default now(),
  check (parent_level <> 'contract' or cardinality(contract_terms) > 0)
);
create index on public.classes (status, course_id);
create index on public.classes (teacher_id);

-- Individual meetings, generated from meeting_rule, each with its own video room.
create table public.class_sessions (
  id              uuid primary key default gen_random_uuid(),
  class_id        uuid not null references public.classes (id) on delete cascade,
  starts_at       timestamptz not null,
  ends_at         timestamptz not null check (ends_at > starts_at),
  video_provider  text,
  video_room      text,
  unique (class_id, starts_at)
);

/* ───────────────────────── billing ───────────────────────── */

create table public.subscriptions (
  household_id            uuid primary key references public.households (id) on delete cascade,
  plan                    text not null check (plan in ('student', 'family')),
  status                  text not null,                  -- Stripe subscription status
  seats                   int not null default 1,
  stripe_subscription_id  text unique,
  current_period_end      timestamptz,
  updated_at              timestamptz not null default now()
);

/* ───────────────────────── enrollment ───────────────────────── */

create table public.contract_signatures (
  id            uuid primary key default gen_random_uuid(),
  class_id      uuid not null references public.classes (id) on delete cascade,
  student_id    uuid not null references public.students (id) on delete cascade,
  signer_id     uuid not null references public.profiles (id),
  signer_name   text not null check (char_length(signer_name) between 2 and 120),
  terms         text[] not null,                         -- exactly what was shown and agreed to
  terms_sha256  text not null,
  ip            inet,
  user_agent    text,
  signed_at     timestamptz not null default now()
);

create table public.enrollments (
  id                     uuid primary key default gen_random_uuid(),
  class_id               uuid not null references public.classes (id) on delete cascade,
  student_id             uuid not null references public.students (id) on delete cascade,
  status                 text not null check (status in ('enrolled', 'waitlisted', 'dropped')),
  contract_signature_id  uuid references public.contract_signatures (id),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  unique (class_id, student_id)
);
create index on public.enrollments (class_id, status, created_at);

/* ───────────────────────── tutoring ───────────────────────── */

create table public.tutoring_sessions (
  id                        uuid primary key default gen_random_uuid(),
  teacher_id                uuid not null references public.teachers (id),
  student_id                uuid not null references public.students (id),
  requested_by              uuid not null references public.profiles (id),
  starts_at                 timestamptz not null,
  minutes                   int not null check (minutes between 15 and 180),
  rate_cents                int not null,
  price_cents               int not null check (price_cents > 0),
  fee_cents                 int not null check (fee_cents >= 0),
  status                    text not null default 'requested'
                              check (status in ('requested', 'accepted', 'paid', 'completed', 'declined', 'cancelled', 'refunded')),
  stripe_payment_intent_id  text unique,
  video_provider            text,
  video_room                text,
  notes                     text check (char_length(notes) <= 600),
  created_at                timestamptz not null default now(),
  updated_at                timestamptz not null default now()
);

/* ───────────────────────── messaging ───────────────────────── */

-- A conversation between a teacher and a household. Parents can always read every thread for
-- their household, including ones with their student.
create table public.threads (
  id            uuid primary key default gen_random_uuid(),
  teacher_id    uuid not null references public.teachers (id) on delete cascade,
  household_id  uuid not null references public.households (id) on delete cascade,
  student_id    uuid references public.students (id) on delete cascade,
  class_id      uuid references public.classes (id) on delete set null,
  created_at    timestamptz not null default now(),
  unique (teacher_id, household_id, student_id)
);

create table public.messages (
  id          uuid primary key default gen_random_uuid(),
  thread_id   uuid not null references public.threads (id) on delete cascade,
  sender_id   uuid not null references public.profiles (id),
  body        text not null check (char_length(body) between 1 and 4000),
  flagged     boolean not null default false,       -- set by the server's safety checks for review
  created_at  timestamptz not null default now()
);
create index on public.messages (thread_id, created_at);

/* ───────────────────────── operations ───────────────────────── */

create table public.audit_log (
  id         bigint generated always as identity primary key,
  actor_id   uuid,
  action     text not null,
  entity     text not null,
  entity_id  text,
  data       jsonb not null default '{}',
  at         timestamptz not null default now()
);

-- Webhook events already processed, so retries are handled once.
create table public.webhook_events (
  id           text primary key,
  provider     text not null,
  received_at  timestamptz not null default now()
);

/* ───────────────────────── helper functions ───────────────────────── */

create or replace function public.is_service() returns boolean
language sql stable as $$ select coalesce(auth.role(), '') = 'service_role' $$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin')
$$;

create or replace function public.is_parent_of_household(hh uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from household_members where household_id = hh and profile_id = auth.uid() and role = 'parent')
$$;

-- Students the caller may act for: students in households they parent, or themselves.
create or replace function public.can_act_for_student(s uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from students st
    where st.id = s
      and (st.login_profile_id = auth.uid() or public.is_parent_of_household(st.household_id))
  )
$$;

create or replace function public.is_parent_of_student(s uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from students st where st.id = s and public.is_parent_of_household(st.household_id))
$$;

create or replace function public.teaches_class(c uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from classes where id = c and teacher_id = auth.uid())
$$;

create or replace function public.has_active_subscription(hh uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from subscriptions
    where household_id = hh and status in ('active', 'trialing')
      and (current_period_end is null or current_period_end > now())
  )
$$;

/* ───────────────────────── guard triggers ───────────────────────── */

-- Users can't promote themselves to admin or teacher, or approve themselves.
create or replace function public.guard_profile() returns trigger
language plpgsql as $$
begin
  if not public.is_service() and new.role is distinct from old.role then
    raise exception 'role can only be changed by the server' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger profiles_guard before update on public.profiles for each row execute function public.guard_profile();

create or replace function public.guard_teacher() returns trigger
language plpgsql as $$
begin
  if not public.is_service() and (new.status is distinct from old.status or new.approved_at is distinct from old.approved_at) then
    raise exception 'teacher status is set by Diamond Hub review' using errcode = '42501';
  end if;
  return new;
end $$;
create trigger teachers_guard before update on public.teachers for each row execute function public.guard_teacher();

-- Only approved teachers can publish classes, and a class can't shrink below its enrollment.
create or replace function public.guard_class() returns trigger
language plpgsql as $$
declare
  enrolled int;
begin
  if new.status = 'published' and not exists (select 1 from teachers where id = new.teacher_id and status = 'approved') then
    raise exception 'only approved teachers can publish classes' using errcode = '42501';
  end if;
  if tg_op = 'UPDATE' and new.size_limit < old.size_limit then
    select count(*) into enrolled from enrollments where class_id = new.id and status = 'enrolled';
    if new.size_limit < enrolled then
      raise exception 'class already has % students enrolled', enrolled using errcode = '23514';
    end if;
  end if;
  return new;
end $$;
create trigger classes_guard before insert or update on public.classes for each row execute function public.guard_class();

/* ───────────────────────── enrollment logic ───────────────────────── */

-- Enrolls a student, or adds them to the waitlist when the class is full. Runs with a row lock on
-- the class so two families can never take the last seat at the same time.
create or replace function public.enroll_student(
  p_class uuid, p_student uuid, p_signer_name text default null, p_terms_sha256 text default null,
  p_ip inet default null, p_user_agent text default null
) returns public.enrollments
language plpgsql security definer set search_path = public as $$
declare
  c        classes%rowtype;
  st       students%rowtype;
  taken    int;
  sig_id   uuid;
  expected text;
  result   enrollments%rowtype;
begin
  select * into st from students where id = p_student;
  if not found or not public.is_parent_of_household(st.household_id) then
    raise exception 'only a parent or guardian can enroll this student' using errcode = '42501';
  end if;
  if not public.has_active_subscription(st.household_id) then
    raise exception 'a Diamond Classroom subscription is required' using errcode = 'P0001', hint = 'subscription_required';
  end if;

  select * into c from classes where id = p_class for update;
  if not found or c.status <> 'published' then
    raise exception 'this class is not open for enrollment' using errcode = 'P0001';
  end if;

  if exists (select 1 from enrollments where class_id = p_class and student_id = p_student and status <> 'dropped') then
    raise exception 'this student is already in this class' using errcode = '23505';
  end if;

  if c.parent_level = 'contract' then
    expected := encode(digest(array_to_string(c.contract_terms, E'\n'), 'sha256'), 'hex');
    if p_signer_name is null or char_length(trim(p_signer_name)) < 2 then
      raise exception 'a parent or guardian must sign the contract' using errcode = 'P0001', hint = 'contract_required';
    end if;
    if p_terms_sha256 is distinct from expected then
      raise exception 'the contract changed; please review it again' using errcode = 'P0001', hint = 'contract_changed';
    end if;
    insert into contract_signatures (class_id, student_id, signer_id, signer_name, terms, terms_sha256, ip, user_agent)
    values (p_class, p_student, auth.uid(), trim(p_signer_name), c.contract_terms, expected, p_ip, p_user_agent)
    returning id into sig_id;
  end if;

  select count(*) into taken from enrollments where class_id = p_class and status = 'enrolled';

  insert into enrollments (class_id, student_id, status, contract_signature_id)
  values (p_class, p_student, case when taken < c.size_limit then 'enrolled' else 'waitlisted' end, sig_id)
  on conflict (class_id, student_id) do update
    set status = excluded.status, contract_signature_id = excluded.contract_signature_id, updated_at = now(), created_at = now()
  returning * into result;

  insert into audit_log (actor_id, action, entity, entity_id, data)
  values (auth.uid(), 'enroll', 'enrollment', result.id::text, jsonb_build_object('status', result.status, 'class', p_class));
  return result;
end $$;

-- Drops an enrollment and moves the first waitlisted student into the freed seat.
create or replace function public.drop_enrollment(p_enrollment uuid) returns public.enrollments
language plpgsql security definer set search_path = public as $$
declare
  e        enrollments%rowtype;
  c        classes%rowtype;
  promoted uuid;
begin
  select * into e from enrollments where id = p_enrollment;
  if not found or not (public.is_parent_of_student(e.student_id) or public.is_service()) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  select * into c from classes where id = e.class_id for update;

  update enrollments set status = 'dropped', updated_at = now() where id = p_enrollment returning * into e;

  if (select count(*) from enrollments where class_id = c.id and status = 'enrolled') < c.size_limit then
    select id into promoted from enrollments
    where class_id = c.id and status = 'waitlisted' order by created_at limit 1 for update;
    if promoted is not null then
      update enrollments set status = 'enrolled', updated_at = now() where id = promoted;
      insert into audit_log (actor_id, action, entity, entity_id) values (auth.uid(), 'promote_waitlist', 'enrollment', promoted::text);
    end if;
  end if;

  insert into audit_log (actor_id, action, entity, entity_id) values (auth.uid(), 'drop', 'enrollment', p_enrollment::text);
  return e;
end $$;

-- Public seat counts without exposing who is enrolled.
create or replace function public.class_seats(p_class uuid) returns table (enrolled int, waitlisted int, size_limit int)
language sql stable security definer set search_path = public as $$
  select
    (select count(*)::int from enrollments where class_id = p_class and status = 'enrolled'),
    (select count(*)::int from enrollments where class_id = p_class and status = 'waitlisted'),
    (select size_limit from classes where id = p_class and status in ('published', 'closed'))
$$;

-- Parents invite students 13+ to their own login. Created only by the server; the new account is
-- linked to the student by the invited email address (never by sign-up data the user controls).
create table public.student_invites (
  email       text primary key,
  student_id  uuid not null references public.students (id) on delete cascade,
  invited_by  uuid not null references public.profiles (id),
  created_at  timestamptz not null default now()
);
alter table public.student_invites enable row level security;

-- New sign-ups get a profile. Invited students are linked to their student record and household;
-- everyone else starts as a parent with their own household.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  hh  uuid;
  inv student_invites%rowtype;
begin
  select * into inv from student_invites where lower(email) = lower(new.email);
  if found then
    insert into profiles (id, full_name, role) values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'student');
    update students set login_profile_id = new.id where id = inv.student_id;
    insert into household_members (household_id, profile_id, role)
      select household_id, new.id, 'student' from students where id = inv.student_id;
    delete from student_invites where email = inv.email;
  else
    insert into profiles (id, full_name, role) values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'parent');
    insert into households (owner_id) values (new.id) returning id into hh;
    insert into household_members (household_id, profile_id, role) values (hh, new.id, 'parent');
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

/* ───────────────────────── row-level security ───────────────────────── */

alter table public.profiles            enable row level security;
alter table public.households          enable row level security;
alter table public.household_members   enable row level security;
alter table public.students            enable row level security;
alter table public.teachers            enable row level security;
alter table public.teacher_payouts     enable row level security;
alter table public.teacher_checks      enable row level security;
alter table public.classes             enable row level security;
alter table public.class_sessions      enable row level security;
alter table public.subscriptions       enable row level security;
alter table public.contract_signatures enable row level security;
alter table public.enrollments         enable row level security;
alter table public.tutoring_sessions   enable row level security;
alter table public.threads             enable row level security;
alter table public.messages            enable row level security;
alter table public.audit_log           enable row level security;
alter table public.webhook_events      enable row level security;

-- profiles: yourself; admins see everyone.
create policy profiles_self_read   on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy profiles_self_update on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- households and members: their parents.
create policy households_read on public.households for select using (public.is_parent_of_household(id));
create policy members_read    on public.household_members for select using (public.is_parent_of_household(household_id) or profile_id = auth.uid());

-- students: parents manage; a student with a login reads their own record; teachers read students
-- enrolled in their classes or booked with them.
create policy students_parent_all on public.students for all
  using (public.is_parent_of_household(household_id)) with check (public.is_parent_of_household(household_id));
create policy students_self_read on public.students for select using (login_profile_id = auth.uid());
create policy students_teacher_read on public.students for select using (
  exists (select 1 from enrollments e join classes c on c.id = e.class_id where e.student_id = students.id and c.teacher_id = auth.uid() and e.status <> 'dropped')
  or exists (select 1 from tutoring_sessions t where t.student_id = students.id and t.teacher_id = auth.uid())
);

-- teachers: approved profiles are public; teachers edit their own (status is guarded by trigger).
create policy teachers_public_read on public.teachers for select using (status = 'approved' or id = auth.uid() or public.is_admin());
create policy teachers_self_update on public.teachers for update using (id = auth.uid()) with check (id = auth.uid());

create policy payouts_self_read on public.teacher_payouts for select using (teacher_id = auth.uid());
create policy checks_self_read  on public.teacher_checks  for select using (teacher_id = auth.uid() or public.is_admin());

-- classes: published ones are public; teachers manage their own.
create policy classes_public_read on public.classes for select using (status in ('published', 'closed') or teacher_id = auth.uid());
create policy classes_teacher_insert on public.classes for insert with check (teacher_id = auth.uid());
create policy classes_teacher_update on public.classes for update using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy classes_teacher_delete on public.classes for delete using (teacher_id = auth.uid() and status = 'draft');

-- class sessions: the teacher, and families with an enrolled student.
create policy sessions_read on public.class_sessions for select using (
  public.teaches_class(class_id)
  or exists (select 1 from enrollments e where e.class_id = class_sessions.class_id and e.status = 'enrolled' and public.can_act_for_student(e.student_id))
);

create policy subs_read on public.subscriptions for select using (public.is_parent_of_household(household_id));

-- enrollments and signatures: the family and the class's teacher. Changes go through enroll_student()/drop_enrollment().
create policy enroll_read on public.enrollments for select using (public.can_act_for_student(student_id) or public.teaches_class(class_id));
create policy sig_read    on public.contract_signatures for select using (public.is_parent_of_student(student_id) or public.teaches_class(class_id));

-- tutoring: the family and the teacher. Created and changed through the server API.
create policy tutoring_read on public.tutoring_sessions for select using (teacher_id = auth.uid() or public.can_act_for_student(student_id));

-- messaging: the teacher, the household's parents, and the student (if they have a login).
create policy threads_read on public.threads for select using (
  teacher_id = auth.uid() or public.is_parent_of_household(household_id)
  or (student_id is not null and exists (select 1 from students s where s.id = threads.student_id and s.login_profile_id = auth.uid()))
);
create policy messages_read on public.messages for select using (
  exists (select 1 from threads t where t.id = messages.thread_id and (
    t.teacher_id = auth.uid() or public.is_parent_of_household(t.household_id)
    or (t.student_id is not null and exists (select 1 from students s where s.id = t.student_id and s.login_profile_id = auth.uid()))
  ))
);
-- audit_log, webhook_events, teacher_checks writes: server only (no policies = no client access).

/* ───────────────────────── grants ───────────────────────── */

grant usage on schema public to anon, authenticated;
grant select on public.teachers, public.classes to anon;
grant execute on function public.class_seats(uuid) to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.households, public.household_members, public.teacher_payouts, public.teacher_checks,
  public.class_sessions, public.subscriptions, public.contract_signatures, public.enrollments,
  public.tutoring_sessions, public.threads, public.messages to authenticated;
grant select, insert, update, delete on public.students to authenticated;
grant select, update on public.teachers to authenticated;
grant select, insert, update, delete on public.classes to authenticated;
grant execute on function public.enroll_student(uuid, uuid, text, text, inet, text), public.drop_enrollment(uuid) to authenticated;
revoke execute on function public.enroll_student(uuid, uuid, text, text, inet, text), public.drop_enrollment(uuid) from anon, public;
