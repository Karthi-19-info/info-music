-- Create songs table
CREATE TABLE IF NOT EXISTS songs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    artist TEXT NOT NULL,
    album TEXT NOT NULL,
    cover_url TEXT NOT NULL,
    audio_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE songs ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access to everyone
CREATE POLICY "Allow read access to all songs"
ON songs FOR SELECT
USING (true);

-- Create policy to allow insert access to everyone
CREATE POLICY "Allow insert access to songs"
ON songs FOR INSERT
WITH CHECK (true);

-- Create policy to allow update access to everyone
CREATE POLICY "Allow update access to songs"
ON songs FOR UPDATE
USING (true);

-- Create policy to allow delete access to everyone
CREATE POLICY "Allow delete access to songs"
ON songs FOR DELETE
USING (true);

-- Create index on created_at for better performance
CREATE INDEX IF NOT EXISTS idx_songs_created_at ON songs(created_at DESC);

-- Create index on title for search performance
CREATE INDEX IF NOT EXISTS idx_songs_title ON songs(title);

-- Create index on artist for search performance
CREATE INDEX IF NOT EXISTS idx_songs_artist ON songs(artist);