/*
  # FastLane Graphics Database Schema

  1. New Tables
    - `quotes`
      - `id` (uuid, primary key)
      - `product_type` (text) - Banner, Yard Sign, Vehicle Lettering, etc.
      - `size` (text) - dimensions or preset size
      - `custom_size` (text) - custom dimensions if applicable
      - `quantity` (integer)
      - `material` (text) - material/finish options
      - `has_artwork` (boolean) - whether customer has print-ready art
      - `needs_design` (boolean) - whether customer needs design help
      - `timeline` (text) - Standard or Rush
      - `delivery_method` (text) - Pickup or Delivery
      - `delivery_address` (text) - delivery address if applicable
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `business_name` (text)
      - `notes` (text)
      - `request_call` (boolean)
      - `preferred_contact_time` (text)
      - `status` (text) - new, contacted, quoted, approved, completed
      - `created_at` (timestamptz)
      
    - `contacts`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `message` (text)
      - `created_at` (timestamptz)
      
    - `newsletter_signups`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public insert access (customers submitting forms)
    - Add policies for authenticated access (staff viewing submissions)
*/

-- Create quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_type text NOT NULL,
  size text,
  custom_size text,
  quantity integer DEFAULT 1,
  material text,
  has_artwork boolean DEFAULT false,
  needs_design boolean DEFAULT false,
  timeline text DEFAULT 'Standard',
  delivery_method text DEFAULT 'Pickup',
  delivery_address text,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  business_name text,
  notes text,
  request_call boolean DEFAULT false,
  preferred_contact_time text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create newsletter signups table
CREATE TABLE IF NOT EXISTS newsletter_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_signups ENABLE ROW LEVEL SECURITY;

-- Quotes policies (public can insert, authenticated can view)
CREATE POLICY "Anyone can submit quotes"
  ON quotes FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view quotes"
  ON quotes FOR SELECT
  TO authenticated
  USING (true);

-- Contacts policies
CREATE POLICY "Anyone can submit contacts"
  ON contacts FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view contacts"
  ON contacts FOR SELECT
  TO authenticated
  USING (true);

-- Newsletter policies
CREATE POLICY "Anyone can sign up for newsletter"
  ON newsletter_signups FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view newsletter signups"
  ON newsletter_signups FOR SELECT
  TO authenticated
  USING (true);