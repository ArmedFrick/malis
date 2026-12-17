-- Malis Restaurant: initial schema
-- Money is stored in integer cents. A null menu price means "price available in restaurant".

create extension if not exists pgcrypto;

-- ---------- Enums ----------
create type user_role        as enum ('customer', 'staff', 'admin');
create type order_type       as enum ('dine_in', 'pickup', 'delivery');
create type order_status     as enum ('pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'completed', 'cancelled');
create type payment_method   as enum ('cash', 'card', 'aba', 'khqr');
create type payment_status   as enum ('pending', 'paid', 'failed', 'refunded');
create type session_status   as enum ('open', 'closed');
create type reservation_status as enum ('pending', 'confirmed', 'seated', 'cancelled', 'no_show');

-- ---------- Shared helpers ----------
create or replace function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- People ----------
create table profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  phone       text,
  role        user_role not null default 'customer',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role in ('staff', 'admin'));
$$;

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function my_role() returns user_role
language sql stable security definer set search_path = public as $$
  select role from profiles where id = auth.uid();
$$;

create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.phone);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

create table delivery_addresses (
  id          uuid primary key default gen_random_uuid(),
  customer_id uuid not null references profiles (id) on delete cascade,
  label       text,
  line1       text not null,
  district    text,
  city        text not null default 'Phnom Penh',
  notes       text,
  lat         double precision,
  lng         double precision,
  is_default  boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index one_default_address_per_customer
  on delivery_addresses (customer_id) where is_default;

-- ---------- Menu ----------
create table menu_categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name_en     text not null,
  name_km     text,
  sort_order  int not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table menu_items (
  id           uuid primary key default gen_random_uuid(),
  category_id  uuid not null references menu_categories (id) on delete restrict,
  slug         text not null unique,
  name_en      text not null,
  name_km      text,
  description  text,
  price_cents  int check (price_cents is null or price_cents >= 0),
  badge        text,
  is_spicy     boolean not null default false,
  is_vegetarian boolean not null default false,
  is_available boolean not null default true,
  sort_order   int not null default 0,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index on menu_items (category_id);

create table menu_item_images (
  id           uuid primary key default gen_random_uuid(),
  item_id      uuid not null references menu_items (id) on delete cascade,
  storage_path text not null,
  alt          text,
  sort_order   int not null default 0,
  is_primary   boolean not null default false,
  created_at   timestamptz not null default now()
);
create unique index one_primary_image_per_item
  on menu_item_images (item_id) where is_primary;

create table modifier_groups (
  id          uuid primary key default gen_random_uuid(),
  item_id     uuid not null references menu_items (id) on delete cascade,
  name        text not null,
  min_select  int not null default 0 check (min_select >= 0),
  max_select  int not null default 1,
  sort_order  int not null default 0,
  check (max_select >= min_select and max_select > 0)
);

create table modifier_options (
  id                uuid primary key default gen_random_uuid(),
  group_id          uuid not null references modifier_groups (id) on delete cascade,
  name              text not null,
  price_delta_cents int not null default 0,
  is_available      boolean not null default true,
  sort_order        int not null default 0
);

-- ---------- Tables & QR sessions ----------
create table restaurant_tables (
  id          uuid primary key default gen_random_uuid(),
  number      int not null unique check (number > 0),
  seats       int not null check (seats > 0),
  area        text,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table table_sessions (
  id          uuid primary key default gen_random_uuid(),
  table_id    uuid not null references restaurant_tables (id) on delete restrict,
  -- The QR code encodes this token, not the table number, so URLs can't be guessed.
  token       text not null unique default encode(gen_random_bytes(16), 'hex'),
  status      session_status not null default 'open',
  opened_at   timestamptz not null default now(),
  closed_at   timestamptz,
  check ((status = 'closed') = (closed_at is not null))
);
create unique index one_open_session_per_table
  on table_sessions (table_id) where status = 'open';

-- ---------- Carts ----------
create table carts (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid references profiles (id) on delete cascade,
  table_session_id uuid references table_sessions (id) on delete cascade,
  order_type       order_type not null default 'pickup',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  check (customer_id is not null or table_session_id is not null)
);

create table cart_items (
  id               uuid primary key default gen_random_uuid(),
  cart_id          uuid not null references carts (id) on delete cascade,
  item_id          uuid not null references menu_items (id) on delete cascade,
  quantity         int not null check (quantity > 0),
  notes            text,
  selected_options jsonb not null default '[]',
  created_at       timestamptz not null default now()
);

-- ---------- Orders ----------
create sequence order_number_seq;

create table orders (
  id                  uuid primary key default gen_random_uuid(),
  order_number        text not null unique
                        default 'MLS-' || lpad(nextval('order_number_seq')::text, 6, '0'),
  customer_id         uuid references profiles (id) on delete set null,
  table_session_id    uuid references table_sessions (id) on delete restrict,
  delivery_address_id uuid references delivery_addresses (id) on delete restrict,
  order_type          order_type not null,
  status              order_status not null default 'pending',
  contact_name        text,
  contact_phone       text,
  pickup_time         timestamptz,
  notes               text,
  subtotal_cents      int not null default 0 check (subtotal_cents >= 0),
  delivery_fee_cents  int not null default 0 check (delivery_fee_cents >= 0),
  total_cents         int not null default 0 check (total_cents >= 0),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  check (order_type <> 'delivery' or delivery_address_id is not null),
  check (order_type <> 'dine_in'  or table_session_id is not null),
  check (customer_id is not null or contact_phone is not null)
);
create index on orders (customer_id);
create index on orders (status);

create table order_items (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references orders (id) on delete cascade,
  item_id          uuid references menu_items (id) on delete set null,
  -- Snapshots, so past orders don't change when the menu does.
  item_name        text not null,
  unit_price_cents int check (unit_price_cents is null or unit_price_cents >= 0),
  quantity         int not null check (quantity > 0),
  selected_options jsonb not null default '[]',
  notes            text
);
create index on order_items (order_id);

create table order_status_history (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders (id) on delete cascade,
  status      order_status not null,
  changed_by  uuid references profiles (id) on delete set null,
  note        text,
  created_at  timestamptz not null default now()
);
create index on order_status_history (order_id);

create or replace function log_order_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.status is distinct from old.status then
    insert into order_status_history (order_id, status, changed_by)
    values (new.id, new.status, auth.uid());
  end if;
  return new;
end $$;

create trigger orders_status_history
  after insert or update of status on orders
  for each row execute function log_order_status();

create table payments (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references orders (id) on delete restrict,
  method       payment_method not null,
  status       payment_status not null default 'pending',
  amount_cents int not null check (amount_cents >= 0),
  provider_ref text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create unique index payments_provider_ref_unique
  on payments (provider_ref) where provider_ref is not null;

-- ---------- Reservations ----------
create table reservations (
  id           uuid primary key default gen_random_uuid(),
  customer_id  uuid references profiles (id) on delete set null,
  guest_name   text not null,
  phone        text not null,
  email        text,
  party_size   int not null check (party_size between 1 and 20),
  reserved_for timestamptz not null,
  status       reservation_status not null default 'pending',
  table_id     uuid references restaurant_tables (id) on delete set null,
  notes        text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index on reservations (reserved_for);

-- ---------- updated_at triggers ----------
do $$
declare t text;
begin
  foreach t in array array['profiles','delivery_addresses','menu_categories','menu_items',
                           'carts','orders','payments','reservations']
  loop
    execute format('create trigger %I_updated_at before update on %I
                    for each row execute function set_updated_at()', t, t);
  end loop;
end $$;

-- ---------- Row Level Security ----------
alter table profiles             enable row level security;
alter table delivery_addresses   enable row level security;
alter table menu_categories      enable row level security;
alter table menu_items           enable row level security;
alter table menu_item_images     enable row level security;
alter table modifier_groups      enable row level security;
alter table modifier_options     enable row level security;
alter table restaurant_tables    enable row level security;
alter table table_sessions       enable row level security;
alter table carts                enable row level security;
alter table cart_items           enable row level security;
alter table orders               enable row level security;
alter table order_items          enable row level security;
alter table order_status_history enable row level security;
alter table payments             enable row level security;
alter table reservations         enable row level security;

-- Profiles: own row; staff can read all. Role changes are blocked for non-admins below.
create policy "read own profile"   on profiles for select using (id = auth.uid() or is_staff());
create policy "update own profile" on profiles for update using (id = auth.uid())
  with check (id = auth.uid() and role = my_role());
create policy "admins manage profiles" on profiles for all
  using (is_admin()) with check (is_admin());

-- Addresses: own rows only.
create policy "own addresses" on delivery_addresses for all
  using (customer_id = auth.uid()) with check (customer_id = auth.uid());

-- Menu: public read; staff manage.
create policy "public read categories" on menu_categories  for select using (is_active or is_staff());
create policy "public read items"      on menu_items       for select using (true);
create policy "public read images"     on menu_item_images for select using (true);
create policy "public read groups"     on modifier_groups  for select using (true);
create policy "public read options"    on modifier_options for select using (true);
create policy "staff manage categories" on menu_categories  for all using (is_staff()) with check (is_staff());
create policy "staff manage items"      on menu_items       for all using (is_staff()) with check (is_staff());
create policy "staff manage images"     on menu_item_images for all using (is_staff()) with check (is_staff());
create policy "staff manage groups"     on modifier_groups  for all using (is_staff()) with check (is_staff());
create policy "staff manage options"    on modifier_options for all using (is_staff()) with check (is_staff());

-- Tables & sessions: staff only. Guests resolve a QR token through a server route, not direct reads.
create policy "staff manage tables"   on restaurant_tables for all using (is_staff()) with check (is_staff());
create policy "staff manage sessions" on table_sessions    for all using (is_staff()) with check (is_staff());

-- Carts: owner only.
create policy "own carts" on carts for all
  using (customer_id = auth.uid()) with check (customer_id = auth.uid());
create policy "own cart items" on cart_items for all
  using (exists (select 1 from carts c where c.id = cart_id and c.customer_id = auth.uid()))
  with check (exists (select 1 from carts c where c.id = cart_id and c.customer_id = auth.uid()));

-- Orders: customers read their own; staff read and update all.
-- Creating orders goes through a server route so prices and totals can't be set by the client.
create policy "read own orders"     on orders for select using (customer_id = auth.uid() or is_staff());
create policy "staff update orders" on orders for update using (is_staff()) with check (is_staff());
create policy "read own order items" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id and (o.customer_id = auth.uid() or is_staff())));
create policy "read own order history" on order_status_history for select
  using (exists (select 1 from orders o where o.id = order_id and (o.customer_id = auth.uid() or is_staff())));
create policy "read own payments" on payments for select
  using (exists (select 1 from orders o where o.id = order_id and (o.customer_id = auth.uid() or is_staff())));
create policy "staff manage payments" on payments for all using (is_staff()) with check (is_staff());

-- Reservations: anyone may request one (as pending); customers read their own; staff manage.
create policy "create reservation" on reservations for insert
  with check (status = 'pending' and table_id is null
              and (customer_id is null or customer_id = auth.uid()));
create policy "read own reservations" on reservations for select
  using (customer_id = auth.uid() or is_staff());
create policy "staff manage reservations" on reservations for update
  using (is_staff()) with check (is_staff());
