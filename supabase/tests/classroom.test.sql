-- Tests for the Diamond Classroom schema: access rules, enrollment, waitlists and contracts.
-- Run with supabase/tests/run.sh. Every block raises an exception on failure.
\set ON_ERROR_STOP on
set client_min_messages = warning;

-- Act as a user (null = signed out). Mirrors how Supabase sets the JWT claims per request.
create or replace function pg_temp.act_as(uid uuid, r text default 'authenticated') returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', coalesce(uid::text, ''), false);
  perform set_config('request.jwt.claim.role', r, false);
  execute format('set role %I', r);
end $$;
grant execute on function pg_temp.act_as(uuid, text) to anon, authenticated, service_role;

create or replace function pg_temp.expect_error(sql text, needle text) returns void language plpgsql as $$
begin
  execute sql;
  raise exception 'expected an error containing "%" from: %', needle, sql;
exception when others then
  if position(lower(needle) in lower(sqlerrm)) = 0 then
    raise exception 'expected "%", got "%" from: %', needle, sqlerrm, sql;
  end if;
end $$;
grant execute on function pg_temp.expect_error(text, text) to anon, authenticated, service_role;

/* ── fixtures (as the server) ── */
select set_config('request.jwt.claim.role', 'service_role', false);
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-00000000000a', 'parent.a@example.com', '{"full_name":"Parent A"}'),
  ('00000000-0000-0000-0000-00000000000b', 'parent.b@example.com', '{"full_name":"Parent B"}'),
  ('00000000-0000-0000-0000-00000000000c', 'parent.c@example.com', '{"full_name":"Parent C"}'),
  ('00000000-0000-0000-0000-0000000000e1', 'teacher@example.com',  '{"full_name":"Taylor Brooks"}'),
  ('00000000-0000-0000-0000-0000000000e2', 'newteacher@example.com', '{"full_name":"New Teacher"}');

-- every sign-up got a profile and a household
do $$ begin
  if (select count(*) from profiles) <> 5 or (select count(*) from households) <> 5 then raise exception 'signup trigger failed'; end if;
end $$;

update profiles set role = 'teacher' where id in ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000e2');
insert into teachers (id, display_name, status, approved_at) values
  ('00000000-0000-0000-0000-0000000000e1', 'Taylor Brooks', 'approved', now()),
  ('00000000-0000-0000-0000-0000000000e2', 'New Teacher', 'applied', null);

insert into students (id, household_id, first_name, grade_level, parental_consent_at)
select v.id::uuid, h.id, v.name, '9', now()
from (values ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000a', 'Ava'),
             ('10000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000b', 'Ben'),
             ('10000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-00000000000c', 'Cam')) v(id, owner, name)
join households h on h.owner_id = v.owner::uuid;

insert into subscriptions (household_id, plan, status, current_period_end)
select id, 'student', 'active', now() + interval '30 days' from households
where owner_id in ('00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000c');

insert into classes (id, teacher_id, course_id, title, format, starts_on, size_limit, parent_level, contract_terms, status) values
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000e1', 'chemistry', 'Chemistry', 'live', '2027-01-11', 2, 'contract', '{"Supervise every home lab.","Sign the lab safety form."}', 'published'),
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-0000000000e1', 'biology', 'Biology', 'live', '2027-01-11', 20, 'none', '{}', 'published');


/* ── 1. a teacher who isn't approved can't publish ── */
select pg_temp.act_as('00000000-0000-0000-0000-0000000000e2');
select pg_temp.expect_error($q$ insert into classes (teacher_id, course_id, title, format, starts_on, size_limit, status)
  values ('00000000-0000-0000-0000-0000000000e2', 'algebra-1', 'Algebra', 'live', '2027-01-11', 10, 'published') $q$, 'only approved teachers');
-- ...but can save a draft
insert into classes (teacher_id, course_id, title, format, starts_on, size_limit)
  values ('00000000-0000-0000-0000-0000000000e2', 'algebra-1', 'Algebra', 'live', '2027-01-11', 10);
-- and can't approve themselves
select pg_temp.expect_error($q$ update teachers set status = 'approved' where id = '00000000-0000-0000-0000-0000000000e2' $q$, 'set by Diamond Hub review');
reset role;

/* ── 2. users can't make themselves admin ── */
select pg_temp.act_as('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect_error($q$ update profiles set role = 'admin' where id = auth.uid() $q$, 'role can only be changed');
reset role;

/* ── 3. contract classes need a signature on the exact terms ── */
select pg_temp.act_as('00000000-0000-0000-0000-00000000000a');
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-00000000000a') $q$, 'must sign');
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-00000000000a', 'Parent A', 'stale-hash') $q$, 'contract changed');
select enroll_student('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-00000000000a', 'Parent A',
  encode(digest(E'Supervise every home lab.\nSign the lab safety form.', 'sha256'), 'hex'));
do $$ begin
  if (select status from enrollments where student_id = '10000000-0000-0000-0000-00000000000a') <> 'enrolled' then raise exception 'A should be enrolled'; end if;
  if (select signer_name from contract_signatures where student_id = '10000000-0000-0000-0000-00000000000a') <> 'Parent A' then raise exception 'signature not stored'; end if;
end $$;
-- a parent can't enroll someone else's child
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-00000000000b') $q$, 'only a parent');
reset role;

/* ── 4. seat limit: the third student is waitlisted, then promoted when a seat frees ── */
select pg_temp.act_as('00000000-0000-0000-0000-00000000000b');
select enroll_student('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-00000000000b', 'Parent B',
  encode(digest(E'Supervise every home lab.\nSign the lab safety form.', 'sha256'), 'hex'));
reset role;
select pg_temp.act_as('00000000-0000-0000-0000-00000000000c');
select enroll_student('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-00000000000c', 'Parent C',
  encode(digest(E'Supervise every home lab.\nSign the lab safety form.', 'sha256'), 'hex'));
do $$ begin
  if (select status from enrollments where student_id = '10000000-0000-0000-0000-00000000000c') <> 'waitlisted' then raise exception 'C should be waitlisted'; end if;
end $$;
reset role;

select pg_temp.act_as('00000000-0000-0000-0000-00000000000a');
select drop_enrollment((select id from enrollments where student_id = '10000000-0000-0000-0000-00000000000a'));
reset role;
do $$ begin
  if (select status from enrollments where student_id = '10000000-0000-0000-0000-00000000000c') <> 'enrolled' then raise exception 'C should be promoted'; end if;
end $$;

/* ── 5. a teacher can't shrink a class below its enrollment ── */
select pg_temp.act_as('00000000-0000-0000-0000-0000000000e1');
select pg_temp.expect_error($q$ update classes set size_limit = 1 where id = '20000000-0000-0000-0000-000000000001' $q$, 'already has 2');
reset role;

/* ── 6. privacy: families only see their own students and enrollments ── */
select pg_temp.act_as('00000000-0000-0000-0000-00000000000b');
do $$ begin
  if (select count(*) from students) <> 1 then raise exception 'B should see only their own student'; end if;
  if (select count(*) from enrollments) <> 1 then raise exception 'B should see only their own enrollment'; end if;
  if (select count(*) from contract_signatures) <> 1 then raise exception 'B should see only their own signature'; end if;
end $$;
reset role;

-- the teacher sees the students in their class (a student who dropped is hidden again)
select pg_temp.act_as('00000000-0000-0000-0000-0000000000e1');
do $$ begin
  if (select count(*) from enrollments) <> 3 then raise exception 'teacher should see 3 enrollments, saw %', (select count(*) from enrollments); end if;
  if (select count(*) from students) <> 2 then raise exception 'teacher should see 2 current students, saw % (%)', (select count(*) from students), (select string_agg(first_name, ',') from students); end if;
end $$;
reset role;

-- the other teacher sees none of them
select pg_temp.act_as('00000000-0000-0000-0000-0000000000e2');
do $$ begin
  if (select count(*) from students) <> 0 then raise exception 'unrelated teacher saw students'; end if;
end $$;
reset role;

/* ── 7. signed-out visitors see approved teachers and published classes only ── */
select pg_temp.act_as(null, 'anon');
do $$ begin
  if (select count(*) from teachers) <> 1 then raise exception 'anon should see 1 approved teacher'; end if;
  if (select count(*) from classes) <> 2 then raise exception 'anon should see 2 published classes'; end if;
  if (select enrolled from class_seats('20000000-0000-0000-0000-000000000001')) <> 2 then raise exception 'seat count wrong'; end if;
end $$;
select pg_temp.expect_error($q$ select * from students $q$, 'permission denied');
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-00000000000a') $q$, 'permission denied');
reset role;

/* ── 8. no subscription, no enrollment ── */
update subscriptions set status = 'canceled' where household_id = (select household_id from students where id = '10000000-0000-0000-0000-00000000000b');
select pg_temp.act_as('00000000-0000-0000-0000-00000000000b');
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-00000000000b') $q$, 'subscription is required');
reset role;

/* ── 9. parents read every message in their household's threads; outsiders read none ── */
insert into threads (id, teacher_id, household_id, student_id)
select '30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000e1', household_id, id from students where id = '10000000-0000-0000-0000-00000000000a';
insert into messages (thread_id, sender_id, body) values ('30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-0000000000e1', 'Welcome to class!');
select pg_temp.act_as('00000000-0000-0000-0000-00000000000a');
do $$ begin if (select count(*) from messages) <> 1 then raise exception 'parent should see the message'; end if; end $$;
reset role;
select pg_temp.act_as('00000000-0000-0000-0000-00000000000c');
do $$ begin if (select count(*) from messages) <> 0 then raise exception 'outsider saw a message'; end if; end $$;
reset role;

/* ── 10. student logins link only through a server-created invite ── */
insert into student_invites (email, student_id, invited_by)
values ('ava@example.com', '10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000a');
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000f1', 'ava@example.com');
-- someone signing up with forged metadata gets a plain parent account, linked to nothing
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000f2', 'intruder@example.com', '{"invited_as":"student","student_id":"10000000-0000-0000-0000-00000000000b"}');
do $$ begin
  if (select login_profile_id from students where id = '10000000-0000-0000-0000-00000000000a') <> '00000000-0000-0000-0000-0000000000f1' then raise exception 'invite did not link'; end if;
  if (select role from profiles where id = '00000000-0000-0000-0000-0000000000f2') <> 'parent' then raise exception 'forged metadata changed the role'; end if;
  if (select login_profile_id from students where id = '10000000-0000-0000-0000-00000000000b') is not null then raise exception 'forged metadata linked a student'; end if;
end $$;
select pg_temp.act_as('00000000-0000-0000-0000-0000000000f1');
do $$ begin
  if (select count(*) from students) <> 1 then raise exception 'student should see only themselves'; end if;
  if (select count(*) from messages) <> 1 then raise exception 'student should see their own thread'; end if;
end $$;
select pg_temp.expect_error($q$ select enroll_student('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-00000000000a') $q$, 'only a parent');
reset role;

select 'all classroom tests passed' as result;
