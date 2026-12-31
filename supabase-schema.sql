-- Mister Coif: demandes de rendez-vous sans compte client.
create table if not exists public.bookings (
  id bigint generated always as identity primary key,
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 100),
  customer_phone text not null check (char_length(trim(customer_phone)) between 6 and 30),
  barber text not null,
  service text not null,
  booking_date date not null,
  booking_time time not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Les visiteurs peuvent envoyer une demande, mais ne peuvent pas lire les réservations.
drop policy if exists "Public can request an appointment" on public.bookings;
create policy "Public can request an appointment"
on public.bookings for insert
to anon
with check (
  status = 'pending'
  and booking_date >= current_date
  and char_length(trim(customer_name)) between 2 and 100
  and char_length(trim(customer_phone)) between 6 and 30
);

-- Aucune policy SELECT/UPDATE/DELETE publique : les visiteurs ne voient pas les données.
-- Pour consulter et gérer les réservations, utiliser le Dashboard Supabase en accès propriétaire.
