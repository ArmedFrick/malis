-- Newer Supabase projects don't grant table access to the API roles automatically.
-- These grants open the door; the row level security policies still decide which rows.

grant usage on schema public to anon, authenticated;

-- Visitors (not signed in): read the menu, request a reservation.
grant select on menu_categories, menu_items, menu_item_images, modifier_groups, modifier_options to anon;
grant insert on reservations to anon;

-- Signed-in users: full access, narrowed by row level security.
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
