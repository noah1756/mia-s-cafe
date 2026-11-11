CREATE TABLE public.menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL DEFAULT 'Breakfast',
  name TEXT NOT NULL,
  price TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.menu_items TO anon, authenticated;
GRANT ALL ON public.menu_items TO service_role;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Menu is publicly readable" ON public.menu_items FOR SELECT TO anon, authenticated USING (true);

CREATE TABLE public.site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Site settings are publicly readable" ON public.site_settings FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.menu_items (category, name, price, description, sort_order) VALUES
('Breakfast', 'Chilaquiles Verdes', '$14', 'Crisp tortillas, salsa verde, fried egg, crema, queso fresco', 1),
('Breakfast', 'Breakfast Burrito', '$13', 'Scrambled eggs, potatoes, cheese, choice of meat', 2),
('Breakfast', 'Blueberry Pancakes', '$11', 'Fresh blueberries, whipped butter, maple syrup', 3),
('Breakfast', 'Mia''s Omelette', '$13', 'Three eggs, peppers, onions, home fries, pico de gallo', 4),
('Mexican Favorites', 'Pernil Platter', '$17', 'Slow-roasted pork shoulder, rice, beans, sautéed veggies', 1),
('Mexican Favorites', 'Chicken Empanadas', '$10', 'Golden pastry, seasoned chicken, house salsa', 2),
('Mexican Favorites', 'Beef Empanadas', '$10', 'Seasoned beef and melted cheese', 3),
('Mexican Favorites', 'Quesadilla', '$12', 'Flour tortilla, melted cheese, fresh herbs, salsa roja', 4),
('Lunch & Sides', 'Cheesesteak Egg Roll', '$9', 'Shaved steak, onions and cheese, crisp wrapper', 1),
('Lunch & Sides', 'Loaded Fries', '$9', 'Homemade queso, bacon, scallions', 2),
('Drinks', 'Horchata', '$5', 'Sweet rice and cinnamon, served ice cold', 1),
('Drinks', 'Café de Olla', '$4', 'Cinnamon and piloncillo spiced coffee', 2),
('Drinks', 'Cappuccino', '$5', 'Double espresso, steamed milk', 3);