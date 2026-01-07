-- Enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- User roles table for moderators
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, role)
);

-- Contacts table for birthdays
CREATE TABLE public.contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    name TEXT NOT NULL,
    birthday DATE,
    phone TEXT,
    email TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Message board table
CREATE TABLE public.message_board (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    author_name TEXT NOT NULL,
    content TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    approved_by UUID,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Lyrics cache table
CREATE TABLE public.lyrics_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    song_title TEXT NOT NULL,
    artist TEXT,
    lyrics TEXT NOT NULL,
    source TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Radio config table
CREATE TABLE public.radio_config (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    stream_url TEXT NOT NULL,
    name TEXT DEFAULT 'Rádio Online',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_board ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lyrics_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.radio_config ENABLE ROW LEVEL SECURITY;

-- Security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
ON public.user_roles FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for contacts
CREATE POLICY "Users can view own contacts"
ON public.contacts FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own contacts"
ON public.contacts FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own contacts"
ON public.contacts FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own contacts"
ON public.contacts FOR DELETE
USING (auth.uid() = user_id);

-- RLS Policies for message_board
CREATE POLICY "Anyone can view approved messages"
ON public.message_board FOR SELECT
USING (status = 'approved');

CREATE POLICY "Authenticated users can insert messages"
ON public.message_board FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Moderators can view all messages"
ON public.message_board FOR SELECT
USING (public.has_role(auth.uid(), 'moderator') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Moderators can update messages"
ON public.message_board FOR UPDATE
USING (public.has_role(auth.uid(), 'moderator') OR public.has_role(auth.uid(), 'admin'));

-- RLS Policies for lyrics_cache
CREATE POLICY "Anyone can view lyrics"
ON public.lyrics_cache FOR SELECT
USING (true);

CREATE POLICY "Moderators can manage lyrics"
ON public.lyrics_cache FOR ALL
USING (public.has_role(auth.uid(), 'moderator') OR public.has_role(auth.uid(), 'admin'));

-- RLS Policies for radio_config
CREATE POLICY "Anyone can view active radio"
ON public.radio_config FOR SELECT
USING (is_active = true);

CREATE POLICY "Admins can manage radio config"
ON public.radio_config FOR ALL
USING (public.has_role(auth.uid(), 'admin'));