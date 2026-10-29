alter table public.profiles
  add column if not exists dream text,
  add column if not exists daily_goal_minutes integer;

comment on column public.profiles.dream is 'Student-written goal or dream shown on the home study reminder';
comment on column public.profiles.daily_goal_minutes is 'Personal daily study target in minutes; null means the app default';