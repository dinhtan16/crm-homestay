CREATE SCHEMA IF NOT EXISTS admin_start;
CREATE TABLE IF NOT EXISTS admin_start.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text NOT NULL UNIQUE,
  name text NOT NULL CHECK (length(name) BETWEEN 1 AND 240),
  category text NOT NULL CHECK (length(category) BETWEEN 1 AND 120),
  price numeric(16, 2) NOT NULL CHECK (price >= 0),
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('active', 'draft'))
);
