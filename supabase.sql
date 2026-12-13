-- Atelier Pointu : base des précommandes (à coller dans Supabase > SQL Editor > Run)

create table if not exists public.preorders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  product text not null check (product in ('noailles','carte','ferry','malmousque','degun')),
  color text not null check (color in ('ecru','blanc','sable','gris')),
  size text not null check (size in ('XS','S','M','L','XL','XXL')),
  email text not null check (char_length(email) between 5 and 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status text not null default 'en attente' check (status in ('en attente','confirmée','annulée'))
);

-- Qui peut voir les stats : ajoute ton e-mail dans cette table (voir LISEZMOI)
create table if not exists public.admins (email text primary key);

alter table public.preorders enable row level security;
alter table public.admins enable row level security;

-- Les visiteurs peuvent seulement AJOUTER une précommande (jamais lire celles des autres)
drop policy if exists "visiteurs ajoutent" on public.preorders;
create policy "visiteurs ajoutent" on public.preorders for insert to anon, authenticated
  with check (status = 'en attente');

-- Les admins lisent et modifient tout
drop policy if exists "admins lisent" on public.preorders;
create policy "admins lisent" on public.preorders for select to authenticated
  using (exists (select 1 from public.admins a where a.email = auth.jwt() ->> 'email'));
drop policy if exists "admins modifient" on public.preorders;
create policy "admins modifient" on public.preorders for update to authenticated
  using (exists (select 1 from public.admins a where a.email = auth.jwt() ->> 'email'));
drop policy if exists "admins se voient" on public.admins;
create policy "admins se voient" on public.admins for select to authenticated
  using (email = auth.jwt() ->> 'email');

-- Compteurs publics pour les jauges (nombres seulement, aucun e-mail)
create or replace function public.preorder_counts()
returns table (product text, n bigint)
language sql security definer set search_path = public stable as $$
  select product, count(*) from public.preorders where status <> 'annulée' group by product;
$$;
grant execute on function public.preorder_counts() to anon, authenticated;
