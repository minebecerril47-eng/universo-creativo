-- Prototype only. Apply first to a disposable Supabase project with synthetic users.
-- No credentials, actual student records, or billing configuration in this migration.
begin;
create table public.uc_student_progress (
  student_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  teacher text not null check (teacher in ('ivonne','sara','genoveva','aime','alejandro','estrellita','polo')),
  module_number smallint not null check (module_number between 1 and 21),
  language text not null check (language in ('es','en')),
  reviewed boolean not null default false,
  primary key (student_id,teacher,module_number,language)
);
alter table public.uc_student_progress enable row level security;
revoke all on public.uc_student_progress from public, anon, authenticated;
grant select, insert, update, delete on public.uc_student_progress to authenticated;
create policy uc_progress_select on public.uc_student_progress for select to authenticated using ((select auth.uid()) = student_id);
create policy uc_progress_insert on public.uc_student_progress for insert to authenticated with check ((select auth.uid()) = student_id);
create policy uc_progress_update on public.uc_student_progress for update to authenticated using ((select auth.uid()) = student_id) with check ((select auth.uid()) = student_id);
create policy uc_progress_delete on public.uc_student_progress for delete to authenticated using ((select auth.uid()) = student_id);
comment on table public.uc_student_progress is 'Self-reported practice progress, never an official grade.';
create table public.uc_official_results (
  student_id uuid not null references auth.users(id) on delete cascade,
  teacher text not null check (teacher in ('ivonne','sara','genoveva','aime','alejandro','estrellita','polo')),
  module_number smallint not null check (module_number between 1 and 21),
  score numeric(5,2) not null check (score between 0 and 100),
  evaluated_at timestamptz not null default now(),
  primary key (student_id,teacher,module_number)
);
alter table public.uc_official_results enable row level security;
revoke all on public.uc_official_results from public, anon, authenticated;
grant select on public.uc_official_results to authenticated;
create policy uc_results_select on public.uc_official_results for select to authenticated using ((select auth.uid()) = student_id);
-- No client write access to official grades. A separately reviewed authorized evaluator service is required.
commit;
