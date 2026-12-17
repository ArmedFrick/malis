-- Generated from src/lib/constants.ts. Prices are intentionally null (shown as "price available in restaurant").

insert into menu_categories (slug, name_en, sort_order) values
  ('appetizers', 'Appetizers', 0),
  ('soups', 'Soups', 1),
  ('main-courses', 'Main Courses', 2),
  ('noodles-rice', 'Noodles & Rice', 3),
  ('desserts', 'Desserts', 4),
  ('beverages', 'Beverages', 5)
on conflict (slug) do nothing;

insert into menu_items (category_id, slug, name_en, name_km, description, price_cents, badge, is_spicy, is_vegetarian, is_available, sort_order)
select c.id, v.slug, v.name_en, v.name_km, v.description, null, v.badge, v.is_spicy, v.is_vegetarian, v.is_available, v.sort_order
from (values
  ('appetizers', 'a1', 'Fish Amok', 'អាម៉ុកត្រី', 'Cambodia''s national dish — freshwater fish steamed in a fragrant coconut curry custard with slok ngor leaves, served in a banana leaf', 'Signature', false, false, true, 0),
  ('appetizers', 'a2', 'Takeo Sausages', 'ត្រកួនតាកែវ', 'Traditional Cambodian pork sausages from Takeo province, grilled and served with fresh herbs, pickled vegetables, and dipping sauce', 'Popular', false, false, true, 1),
  ('appetizers', 'a3', 'Fresh Spring Rolls', 'នំបញ្ចុក', 'Delicate rice paper rolls filled with fresh herbs, vermicelli noodles, and shrimp, served with a tangy peanut dipping sauce', null, false, false, true, 2),
  ('soups', 's1', 'Samlor Korko', 'សម្លកកូរ', 'A rich, traditional Khmer soup with mixed vegetables, herbs, and prahok paste — often considered Cambodia''s signature soup', 'Traditional', false, false, true, 3),
  ('soups', 's2', 'Khmer Noodle Soup', 'គុយទាវ', 'Aromatic pork and prawn broth with rice noodles, bean sprouts, fresh herbs, and crispy shallots', null, false, false, true, 4),
  ('main-courses', 'm1', 'Saraman Beef', 'សារ៉ាម៉ង់សាច់គោ', 'Tender beef slowly braised in a rich, aromatic Saraman curry sauce with roasted coconut, star anise, and cardamom', 'Chef''s Pick', false, false, true, 5),
  ('main-courses', 'm2', 'Royal Mak Mee', 'មាក់មី', 'Stir-fried egg noodles with a rich sauce of minced pork, vegetables, and aromatic spices — a dish from the Cambodian royal court tradition', 'Royal', false, false, true, 6),
  ('main-courses', 'm3', 'Grilled Mekong River Fish', null, 'Whole freshwater fish grilled over charcoal, served with a green mango salad and tangy Khmer dipping sauce', null, false, false, true, 7),
  ('main-courses', 'm4', 'Loc Lac', 'ឡុកឡាក់', 'Stir-fried marinated beef cubes served on a bed of fresh greens with a lime and black pepper dipping sauce, topped with a fried egg', 'Popular', false, false, true, 8),
  ('noodles-rice', 'n1', 'Bai Sach Chrouk', 'បាយសាច់ជ្រូក', 'Cambodia''s beloved breakfast — thinly sliced pork marinated in coconut milk and garlic, grilled and served over broken rice with pickled daikon', 'Must Try', false, false, true, 9),
  ('noodles-rice', 'n2', 'Kampot Pepper Fried Rice', null, 'Fragrant jasmine rice wok-fried with vegetables, egg, and the celebrated Kampot pepper — served with fresh herbs', null, false, false, true, 10),
  ('desserts', 'd1', 'Mango Sticky Rice', 'បាយដំណើបស្វាយ', 'Sweet coconut sticky rice topped with ripe mango slices and toasted sesame seeds', 'Seasonal', false, false, true, 11),
  ('desserts', 'd2', 'Num Ansom Chek', 'នំអន្សមចេក', 'Traditional Khmer banana cake wrapped in banana leaf, steamed with coconut milk and sticky rice', null, false, false, true, 12),
  ('beverages', 'b1', 'Cambodian Iced Coffee', 'កាហ្វេទឹកកក', 'Strong Cambodian roast coffee with sweetened condensed milk, served over ice', 'Popular', false, false, true, 13),
  ('beverages', 'b2', 'Fresh Coconut Water', null, 'Chilled young coconut, served fresh with a straw', null, false, false, true, 14),
  ('beverages', 'b3', 'Lemongrass & Ginger Tea', null, 'Freshly brewed lemongrass and ginger, sweetened with palm sugar — served hot or iced', null, false, false, true, 15)
) as v(category_slug, slug, name_en, name_km, description, badge, is_spicy, is_vegetarian, is_available, sort_order)
join menu_categories c on c.slug = v.category_slug
on conflict (slug) do nothing;

-- Placeholder photos (Unsplash URLs) until real images are uploaded to Supabase Storage.
insert into menu_item_images (item_id, storage_path, alt, is_primary)
select i.id, v.url, i.name_en, true
from (values
  ('a1', 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=600&fit=crop'),
  ('a2', 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&h=600&fit=crop'),
  ('a3', 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&h=600&fit=crop'),
  ('s1', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=600&fit=crop'),
  ('s2', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=600&fit=crop'),
  ('m1', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop'),
  ('m2', 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=600&fit=crop'),
  ('m3', 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop'),
  ('m4', 'https://images.unsplash.com/photo-1432139509613-5c4255a1d197?w=600&h=600&fit=crop'),
  ('n1', 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=600&fit=crop'),
  ('n2', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=600&fit=crop'),
  ('d1', 'https://images.unsplash.com/photo-1621293954908-907159247fc8?w=600&h=600&fit=crop'),
  ('d2', 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=600&fit=crop'),
  ('b1', 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop'),
  ('b2', 'https://images.unsplash.com/photo-1525385133512-2f3bdd585f9b?w=600&h=600&fit=crop'),
  ('b3', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=600&fit=crop')
) as v(slug, url)
join menu_items i on i.slug = v.slug
on conflict do nothing;

insert into restaurant_tables (number, seats, area) values
  (1, 4, 'Main hall'),
  (2, 4, 'Main hall'),
  (3, 4, 'Main hall'),
  (4, 4, 'Main hall'),
  (5, 4, 'Main hall'),
  (6, 4, 'Main hall'),
  (7, 4, 'Main hall'),
  (8, 4, 'Main hall'),
  (9, 6, 'Garden'),
  (10, 6, 'Garden'),
  (11, 6, 'Garden'),
  (12, 6, 'Garden')
on conflict (number) do nothing;
