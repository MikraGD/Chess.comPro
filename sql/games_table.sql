-- ============================================================================
-- Chess.com Pro: Online Multiplayer Games Table
-- Run this in Supabase SQL Editor
-- ============================================================================

-- 1. Create games table
CREATE TABLE IF NOT EXISTS public.games (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_code       CHAR(6) NOT NULL UNIQUE,
    fen             TEXT NOT NULL DEFAULT 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    turn            TEXT NOT NULL DEFAULT 'w',              -- 'w' or 'b'
    white_id        UUID NOT NULL REFERENCES auth.users(id),
    black_id        UUID REFERENCES auth.users(id),          -- NULL = waiting for opponent
    status          TEXT NOT NULL DEFAULT 'waiting',        -- 'waiting', 'active', 'finished'
    winner          TEXT,                                    -- 'white', 'black', 'draw'
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    finished_at     TIMESTAMPTZ
);

-- 2. Index for fast room code lookups
CREATE INDEX IF NOT EXISTS idx_games_room_code ON public.games(room_code);
CREATE INDEX IF NOT EXISTS idx_games_white_id ON public.games(white_id);
CREATE INDEX IF NOT EXISTS idx_games_black_id ON public.games(black_id);
CREATE INDEX IF NOT EXISTS idx_games_status ON public.games(status);

-- 3. Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trigger_games_updated_at ON public.games;
CREATE TRIGGER trigger_games_updated_at
    BEFORE UPDATE ON public.games
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. Enable Row Level Security
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies

-- Allow authenticated/anonymous users to CREATE games (become white player)
CREATE POLICY "Allow creating games" ON public.games
    FOR INSERT
    WITH CHECK (
        auth.uid() = white_id
    );

-- Allow white player to UPDATE their game (make moves, finish game)
CREATE POLICY "White player can update" ON public.games
    FOR UPDATE
    USING (auth.uid() = white_id)
    WITH CHECK (auth.uid() = white_id);

-- Allow black player to UPDATE after they join (make moves)
CREATE POLICY "Black player can update" ON public.games
    FOR UPDATE
    USING (auth.uid() = black_id)
    WITH CHECK (auth.uid() = black_id);

-- Allow SELECT for: white player, black player, or public viewing of active games
CREATE POLICY "Players can read own games" ON public.games
    FOR SELECT
    USING (
        auth.uid() = white_id
        OR auth.uid() = black_id
        OR status = 'active'  -- spectators can view active games
    );

-- Allow anonymous users to JOIN as black (update black_id from NULL to their id)
-- This requires a separate policy because black_id starts as NULL
CREATE POLICY "Anonymous can join as black" ON public.games
    FOR UPDATE
    USING (
        black_id IS NULL
        AND auth.uid() != white_id
    )
    WITH CHECK (
        black_id = auth.uid()
        AND auth.uid() != white_id
    );

-- 6. Enable Realtime on games table
ALTER PUBLICATION supabase_realtime ADD TABLE public.games;

-- 7. Optional: Helper function to generate room codes
CREATE OR REPLACE FUNCTION public.generate_room_code()
RETURNS CHAR(6) LANGUAGE plpgsql VOLATILE AS $$
DECLARE
    code CHAR(6);
    chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- No O, I, 0, 1
    i INT;
BEGIN
    LOOP
        code := '';
        FOR i IN 1..6 LOOP
            code := code || substr(chars, floor(random() * length(chars) + 1)::int, 1);
        END LOOP;
        EXIT WHEN NOT EXISTS (SELECT 1 FROM public.games WHERE room_code = code);
    END LOOP;
    RETURN code;
END $$;

-- 8. Optional: Clean up old finished games (run via pg_cron or scheduled job)
-- DELETE FROM public.games WHERE status = 'finished' AND finished_at < now() - interval '30 days';