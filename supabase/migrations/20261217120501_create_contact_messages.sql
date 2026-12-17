/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
   - `contact_messages`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null) — visitor's name from the contact form
     - `email` (text, not null) — visitor's email for replies
     - `message` (text, not null) — the message body
     - `created_at` (timestamptz, default now) — when the message was sent
2. Security
   - Enable RLS on `contact_messages`.
   - Grant INSERT to `anon` + `authenticated` so the public contact form can save messages.
   - INSERT-only policy WITH CHECK (true): visitors may submit messages but cannot
     read, edit or delete anyone's messages. Reading is reserved for the bakery
     owner via the dashboard/service role.
   - No SELECT grant to anon/authenticated: message contents stay private.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
