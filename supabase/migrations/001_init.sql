-- Portfolio agent — initial schema
-- Already applied to Supabase. Kept here as documentation / recovery reference.

create table if not exists public.agent_conversations (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid unique not null,
  locale      text not null default 'en',
  turns       jsonb not null default '[]'::jsonb,
  user_agent  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists idx_agent_conversations_updated_at
  on public.agent_conversations (updated_at desc);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_agent_conversations_updated_at on public.agent_conversations;
create trigger trg_agent_conversations_updated_at
  before update on public.agent_conversations
  for each row execute function public.set_updated_at();

alter table public.agent_conversations enable row level security;
