-- Normalize an already-deployed database to the single $99 lifetime offer.
-- Run this after the existing profile, project-limit, and activation-request migrations.

BEGIN;

DO $$
DECLARE
  constraint_name TEXT;
BEGIN
  IF to_regclass('public.profiles') IS NOT NULL THEN
    FOR constraint_name IN
      SELECT conname
      FROM pg_constraint
      WHERE conrelid = 'public.profiles'::regclass
        AND contype = 'c'
        AND pg_get_constraintdef(oid) ILIKE '%subscription_plan%'
    LOOP
      EXECUTE format('ALTER TABLE public.profiles DROP CONSTRAINT %I', constraint_name);
    END LOOP;

    UPDATE public.profiles
    SET subscription_plan = 'all_access'
    WHERE subscription_plan IS DISTINCT FROM 'all_access';

    ALTER TABLE public.profiles
      ALTER COLUMN subscription_plan SET DEFAULT 'all_access',
      ALTER COLUMN subscription_plan SET NOT NULL;

    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_subscription_plan_single_offer_check
      CHECK (subscription_plan = 'all_access');
  END IF;
END;
$$;

UPDATE auth.users
SET raw_user_meta_data = jsonb_set(
  COALESCE(raw_user_meta_data, '{}'::jsonb),
  '{subscription_plan}',
  '"all_access"'::jsonb,
  true
)
WHERE raw_user_meta_data IS NOT NULL
  AND raw_user_meta_data->>'subscription_plan' IS DISTINCT FROM 'all_access';

DO $$
DECLARE
  constraint_name TEXT;
BEGIN
  IF to_regclass('public.subscription_upgrade_requests') IS NOT NULL THEN
    FOR constraint_name IN
      SELECT conname
      FROM pg_constraint
      WHERE conrelid = 'public.subscription_upgrade_requests'::regclass
        AND contype = 'c'
        AND (
          pg_get_constraintdef(oid) ILIKE '%current_plan%'
          OR pg_get_constraintdef(oid) ILIKE '%requested_plan%'
        )
    LOOP
      EXECUTE format('ALTER TABLE public.subscription_upgrade_requests DROP CONSTRAINT %I', constraint_name);
    END LOOP;

    UPDATE public.subscription_upgrade_requests
    SET current_plan = 'all_access',
        requested_plan = 'all_access'
    WHERE current_plan IS DISTINCT FROM 'all_access'
       OR requested_plan IS DISTINCT FROM 'all_access';

    ALTER TABLE public.subscription_upgrade_requests
      ADD CONSTRAINT subscription_upgrade_requests_single_offer_check
      CHECK (current_plan = 'all_access' AND requested_plan = 'all_access');
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_subscription_project_limit(plan_id TEXT)
RETURNS INTEGER
LANGUAGE SQL
IMMUTABLE
AS $$
  SELECT NULL::INTEGER;
$$;

DROP TRIGGER IF EXISTS business_canvas_project_limit_trigger ON public.business_canvas;
DROP FUNCTION IF EXISTS public.enforce_business_canvas_project_limit();

CREATE OR REPLACE FUNCTION public.create_business_canvas_atomic(
  p_canvas_data JSONB, p_project_title TEXT, p_sector_label TEXT DEFAULT NULL,
  p_sector_group TEXT DEFAULT NULL, p_opportunity_title TEXT DEFAULT NULL,
  p_project_summary TEXT DEFAULT NULL, p_current_stage TEXT DEFAULT 'discovery',
  p_readiness_score INTEGER DEFAULT 0, p_validation_score INTEGER DEFAULT 0,
  p_execution_score INTEGER DEFAULT 0, p_journey_progress INTEGER DEFAULT 0
)
RETURNS TABLE (id UUID, row_version INTEGER)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  v_user_id UUID := auth.uid();
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'not authenticated' USING ERRCODE = '28000';
  END IF;

  RETURN QUERY INSERT INTO public.business_canvas
    (user_id, canvas_data, project_title, sector_label, sector_group, opportunity_title,
     project_summary, current_stage, readiness_score, validation_score, execution_score, journey_progress)
  VALUES (v_user_id, COALESCE(p_canvas_data, '{}'::JSONB), COALESCE(NULLIF(TRIM(p_project_title), ''), 'مشروع بدون اسم'),
    p_sector_label, p_sector_group, p_opportunity_title, p_project_summary, COALESCE(NULLIF(p_current_stage, ''), 'discovery'),
    GREATEST(0, LEAST(100, COALESCE(p_readiness_score, 0))), GREATEST(0, LEAST(100, COALESCE(p_validation_score, 0))),
    GREATEST(0, LEAST(100, COALESCE(p_execution_score, 0))), GREATEST(0, LEAST(100, COALESCE(p_journey_progress, 0)))
  RETURNING business_canvas.id, business_canvas.row_version;
END;
$$;

COMMIT;
