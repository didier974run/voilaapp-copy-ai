/*
  # Video Orders Schema

  1. New Tables
    - `video_orders`: Stores video order information
      - `id` (uuid, primary key)
      - `user_id` (references auth.users)
      - `property_url` (text)
      - `music_type` (text)
      - `voiceover` (boolean)
      - `branding_asset` (text, optional file path)
      - `order_status` (enum)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on video_orders table
    - Add policy for users to view their own orders
    - Add policy for users to insert their own orders
*/

CREATE TYPE video_order_status AS ENUM (
  'pending',
  'in_progress',
  'completed',
  'failed'
);

CREATE TABLE IF NOT EXISTS video_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) NOT NULL,
  property_url text NOT NULL,
  music_type text DEFAULT 'Let AI Choose',
  voiceover boolean DEFAULT false,
  branding_asset text DEFAULT NULL,
  order_status video_order_status DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE video_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own video orders"
  ON video_orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own video orders"
  ON video_orders
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own video orders"
  ON video_orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS video_orders_user_id_idx ON video_orders(user_id);
CREATE INDEX IF NOT EXISTS video_orders_status_idx ON video_orders(order_status);