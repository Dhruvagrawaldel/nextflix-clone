-- Run this SQL in your Supabase SQL Editor to create the necessary tables

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Movies Table
CREATE TABLE public.movies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    poster_url VARCHAR(1024),
    banner_url VARCHAR(1024),
    trailer_url VARCHAR(1024),
    year INTEGER,
    rating VARCHAR(50),
    language VARCHAR(100),
    duration VARCHAR(50),
    director VARCHAR(255),
    cast_members TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Genres Table
CREATE TABLE public.genres (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) UNIQUE NOT NULL
);

-- Movie Genres Join Table
CREATE TABLE public.movie_genres (
    movie_id UUID REFERENCES public.movies(id) ON DELETE CASCADE,
    genre_id UUID REFERENCES public.genres(id) ON DELETE CASCADE,
    PRIMARY KEY (movie_id, genre_id)
);

-- Insert dummy data
INSERT INTO public.genres (name) VALUES 
('Action'), ('Comedy'), ('Drama'), ('Sci-Fi'), ('Thriller'), ('Horror'), ('Romance');
