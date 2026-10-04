DO $$
DECLARE d text;
BEGIN
  d := pg_get_functiondef('public.submit_placement_test'::regproc);
  d := replace(d, 'ARRAY[1,1,1,1,2,2,2,2,2,1,2,2,2,2,1,1,1,1,1,2,2,1,2,1,1,1,1,2,1,2,2,1,2,1,2,0,2,1,0,1,0,1,0,2,0,1,1,1,3,2,1,1,0,1,1,2,1,0,1,0,1,1,2,0,0,1,0,0,3,1,', 'ARRAY[1,1,1,1,2,2,2,2,2,1,2,2,2,2,1,1,1,1,1,2,2,1,2,1,1,1,1,2,1,2,2,1,2,1,2,1,2,1,0,1,0,1,0,2,0,1,1,1,3,2,1,1,0,1,1,2,1,0,1,0,1,1,2,0,0,1,0,0,0,1,');
  d := replace(d, 'IF v_level_correct[v_level]::numeric / v_level_total[v_level] >= 0.5 THEN', 'IF v_level_total[v_level] = 1 THEN IF v_level_correct[v_level] = 1 THEN v_level_result := v_level; END IF; CONTINUE; END IF; IF v_level_correct[v_level]::numeric / v_level_total[v_level] >= 0.6 THEN');
  EXECUTE d;
  d := pg_get_functiondef('public.placement_answer_key'::regproc);
  d := replace(d, '1,2,1,2,0,2,1,0,1,0,1,0,2,0,1,1,1,3,2,1,1,0,1,1,2,1,0,1,0,1,1,2,0,0,1,0,0,3,1,', '1,2,1,2,1,2,1,0,1,0,1,0,2,0,1,1,1,3,2,1,1,0,1,1,2,1,0,1,0,1,1,2,0,0,1,0,0,0,1,');
  EXECUTE d;
END $$;