CREATE TABLE public.secret_messages (
  id text PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('text','voice')),
  ciphertext text,
  iv text NOT NULL,
  key_salt text NOT NULL,
  password_hash text NOT NULL,
  password_salt text NOT NULL,
  hint text,
  storage_path text,
  mime_type text,
  expires_at timestamptz,
  max_attempts integer,
  attempts_used integer NOT NULL DEFAULT 0,
  destroyed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.secret_messages TO service_role;
ALTER TABLE public.secret_messages ENABLE ROW LEVEL SECURITY;
-- No policies: only the server (service role) can access rows.

CREATE OR REPLACE FUNCTION public.register_failed_attempt(_id text)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _used integer;
BEGIN
  UPDATE public.secret_messages
     SET attempts_used = attempts_used + 1
   WHERE id = _id
  RETURNING attempts_used INTO _used;
  RETURN _used;
END;
$$;

REVOKE ALL ON FUNCTION public.register_failed_attempt(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_failed_attempt(text) TO service_role;