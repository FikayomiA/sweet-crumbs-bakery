/*
# Create checkout_orders table (single-tenant, no auth)

1. New Tables
   - `checkout_orders`
     - `id` (uuid, primary key, auto-generated)
     - `order_reference` (text, not null, unique) — human-readable reference shown to the customer, e.g. SC-XXXXXX
     - `customer_name` (text, not null) — customer's full name
     - `phone` (text, not null) — contact phone number
     - `delivery_address` (text, not null) — delivery address
     - `items` (jsonb, not null) — array of ordered items: product id, name, unit price, quantity
     - `total_amount` (integer, not null) — order total in naira
     - `created_at` (timestamptz, default now)
2. Security
   - Enable RLS on `checkout_orders`.
   - Grant INSERT on the listed columns only to `anon` + `authenticated` so the public checkout can save demo orders.
   - INSERT-only policy WITH CHECK (true): visitors can place demo orders but cannot read, edit or delete any orders.
     Reading is reserved for the bakery owner via the dashboard/service role.
*/

CREATE TABLE IF NOT EXISTS checkout_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_reference text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  phone text NOT NULL,
  delivery_address text NOT NULL,
  items jsonb NOT NULL,
  total_amount integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE checkout_orders ENABLE ROW LEVEL SECURITY;

GRANT INSERT (order_reference, customer_name, phone, delivery_address, items, total_amount)
ON checkout_orders TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can place a demo order" ON checkout_orders;
CREATE POLICY "Anyone can place a demo order"
ON checkout_orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
