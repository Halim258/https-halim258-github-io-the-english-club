CREATE OR REPLACE FUNCTION public.verify_placement_result()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE
  v_answer jsonb;
  v_question_id integer;
  v_selected integer;
  v_level integer;
  v_correct integer;
  v_seen integer[] := '{}';
  v_score integer := 0;
  v_level_total integer[] := array_fill(0, ARRAY[6]);
  v_level_correct integer[] := array_fill(0, ARRAY[6]);
  v_level_result integer := 1;
  v_result jsonb := '[]'::jsonb;
  v_keys integer[] := ARRAY[1,1,1,1,2,2,2,2,2,1,2,2,2,2,1,1,1,1,1,2,2,1,2,1,1,1,1,1,2,1,2,2,1,2,1,2,0,2,1,0,1,0,1,0,2,0,1,1,1,3,2,1,1,0,1,1,2,1,0,1,0,1,1,2,0,0,1,0,0,3,1,0,1,0,0,2,0,2,0,0,1,0,1,0,1,0,2,0,0,1,0];
BEGIN
  IF auth.uid() IS NULL OR NEW.user_id IS DISTINCT FROM auth.uid() THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;
  IF jsonb_typeof(NEW.answers) IS DISTINCT FROM 'array' OR jsonb_array_length(NEW.answers) <> 25 THEN
    RAISE EXCEPTION 'A completed test must have 25 answers';
  END IF;
  IF NEW.time_taken_seconds IS NOT NULL AND (NEW.time_taken_seconds < 0 OR NEW.time_taken_seconds > 86400) THEN
    RAISE EXCEPTION 'Invalid test duration';
  END IF;
  FOR v_answer IN SELECT value FROM jsonb_array_elements(NEW.answers) LOOP
    IF jsonb_typeof(v_answer) IS DISTINCT FROM 'object'
       OR jsonb_typeof(v_answer -> 'questionId') IS DISTINCT FROM 'number'
       OR jsonb_typeof(v_answer -> 'selected') IS DISTINCT FROM 'number'
       OR (v_answer ->> 'questionId') !~ '^[0-9]+$'
       OR (v_answer ->> 'selected') !~ '^[0-9]+$' THEN
      RAISE EXCEPTION 'Invalid test answer';
    END IF;
    v_question_id := (v_answer ->> 'questionId')::integer;
    v_selected := (v_answer ->> 'selected')::integer;
    IF v_question_id < 1 OR v_question_id > 90 OR v_selected < 0 OR v_selected > 3 OR v_question_id = ANY(v_seen) THEN
      RAISE EXCEPTION 'Invalid or repeated test question';
    END IF;
    v_seen := array_append(v_seen, v_question_id);
    v_level := ((v_question_id - 1) / 15) + 1;
    v_correct := v_keys[v_question_id];
    v_level_total[v_level] := v_level_total[v_level] + 1;
    IF v_selected = v_correct THEN
      v_score := v_score + 1;
      v_level_correct[v_level] := v_level_correct[v_level] + 1;
    END IF;
    v_result := v_result || jsonb_build_array(jsonb_build_object(
      'questionId', v_question_id, 'level', (ARRAY['A1','A2','B1','B2','C1','C2'])[v_level],
      'selected', v_selected, 'correct', v_correct, 'isCorrect', v_selected = v_correct
    ));
  END LOOP;
  FOR v_level IN 1..6 LOOP
    IF v_level_total[v_level] = 0 THEN CONTINUE; END IF;
    IF v_level_correct[v_level]::numeric / v_level_total[v_level] >= 0.5 THEN
      v_level_result := v_level;
    ELSE
      EXIT;
    END IF;
  END LOOP;
  NEW.answers := v_result;
  NEW.score := v_score;
  NEW.total_questions := 25;
  NEW.cefr_level := (ARRAY['A1','A2','B1','B2','C1','C2'])[v_level_result];
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.verify_placement_result() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER verify_placement_result_before_insert
BEFORE INSERT ON public.placement_test_results
FOR EACH ROW EXECUTE FUNCTION public.verify_placement_result();
CREATE POLICY "Users can submit verified own placement results" ON public.placement_test_results
FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());