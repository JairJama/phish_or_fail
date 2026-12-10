begin;

create table if not exists public.scenarios (
  id uuid primary key,
  position integer not null unique check (position between 1 and 5),
  title text not null,
  channel text not null check (channel in ('chat', 'sms', 'correo', 'pantalla')),
  messages jsonb not null check (jsonb_typeof(messages) = 'array'),
  options jsonb not null check (
    case when jsonb_typeof(options) = 'array' then jsonb_array_length(options) = 3 else false end
  )
);

alter table public.scenarios enable row level security;

revoke all privileges on table public.scenarios from public, anon, authenticated;
grant select on table public.scenarios to anon;

drop policy if exists "Visitors read scenarios" on public.scenarios;
create policy "Visitors read scenarios"
  on public.scenarios for select to anon using (true);

commit;
