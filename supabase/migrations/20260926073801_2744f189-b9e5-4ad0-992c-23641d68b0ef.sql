GRANT INSERT ON public.placement_test_results TO authenticated;
ALTER FUNCTION public.submit_placement_test(jsonb, integer) SECURITY INVOKER;