-- Run this in your Supabase SQL Editor

-- Users Table (Extended profile)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'USER' CHECK (role IN ('USER', 'ADMIN')),
  active_subscription BOOLEAN DEFAULT false,
  subscription_tier TEXT NULL, -- 'IMPACT' or 'LEGACY'
  selected_charity_id INTEGER NULL,
  charity_contribution_percentage INTEGER DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Charities Table
CREATE TABLE IF NOT EXISTS public.charities (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Insert Demo Charities
INSERT INTO public.charities (name, category, location, description) VALUES
('Global Giving Foundation', 'International Aid', 'Global', 'Providing relief and development to communities worldwide.'),
('Youth Sports Initiative', 'Youth & Education', 'North America', 'Empowering underprivileged youth through athletic programs.'),
('Ocean Cleanup Coalition', 'Environment', 'Global', 'Developing advanced technologies to rid the oceans of plastic.'),
('Veterans First Action', 'Veterans', 'National', 'Providing mental health resources and housing assistance for veterans.')
ON CONFLICT DO NOTHING;

-- Scores Table
CREATE TABLE IF NOT EXISTS public.scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 45),
  date_played TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Draws Table
CREATE TABLE IF NOT EXISTS public.draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  month TEXT NOT NULL, -- e.g., 'February'
  year INTEGER NOT NULL, -- e.g., 2026
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PUBLISHED')),
  winning_numbers INTEGER[] NULL,
  total_pool NUMERIC DEFAULT 0,
  match_5_prize NUMERIC DEFAULT 0,
  match_4_prize NUMERIC DEFAULT 0,
  match_3_prize NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Winnings Table
CREATE TABLE IF NOT EXISTS public.winnings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  draw_id UUID REFERENCES public.draws(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  match_type INTEGER CHECK (match_type IN (3, 4, 5)),
  prize_amount NUMERIC NOT NULL,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'APPROVED', 'PAID')),
  proof_image_url TEXT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Set Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.charities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.winnings ENABLE ROW LEVEL SECURITY;

-- Create Policies
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Public charities are viewable by everyone." ON public.charities FOR SELECT USING (true);

CREATE POLICY "Users can view own scores." ON public.scores FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own scores." ON public.scores FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own scores." ON public.scores FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Public draws are viewable by everyone." ON public.draws FOR SELECT USING (true);

CREATE POLICY "Users can view own winnings." ON public.winnings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own winnings." ON public.winnings FOR UPDATE USING (auth.uid() = user_id);

-- Automated Function to Handle New User Signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (new.id, new.email, 'USER');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for New User Signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
