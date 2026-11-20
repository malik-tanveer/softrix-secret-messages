CREATE TABLE public.rate_limits (
  key text NOT NULL,
  action text NOT NULL,
  window_start timestamptz NOT NULL,
  count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (key, action, window_start)
);

GRANT ALL ON public.rate_limits TO service_role;
ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.hit_rate_limit(_key text, _action text, _limit integer, _window_seconds integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _window timestamptz := to_timestamp(floor(extract(epoch from now()) / _window_seconds) * _window_seconds);
  _count integer;
BEGIN
  INSERT INTO public.rate_limits AS r (key, action, window_start, count)
  VALUES (_key, _action, _window, 1)
  ON CONFLICT (key, action, window_start)
  DO UPDATE SET count = r.count + 1
  RETURNING count INTO _count;

  DELETE FROM public.rate_limits
   WHERE window_start < now() - make_interval(secs => _window_seconds * 2)
     AND random() < 0.05;

  RETURN _count <= _limit;
END;
$$;

REVOKE ALL ON FUNCTION public.hit_rate_limit(text, text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.hit_rate_limit(text, text, integer, integer) TO service_role;