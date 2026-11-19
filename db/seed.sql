
-- Coworking example data
INSERT INTO public.cowork_visitors (id, name, phone, notes) VALUES
 ('c0000000-0000-0000-0000-000000000001','Omar Hassan','01011112222','Likes the balcony table'),
 ('c0000000-0000-0000-0000-000000000002','Nour Adel','01233334444',NULL),
 ('c0000000-0000-0000-0000-000000000003','Youssef Samir','01155556666','Freelance designer')
ON CONFLICT DO NOTHING;
INSERT INTO public.cowork_sessions (visitor_id, check_in, check_out, minutes, hourly_rate, time_cost, drinks_total, total, status, payment_method, paid_at, receipt_no) VALUES
 ('c0000000-0000-0000-0000-000000000001', now() - interval '1 day 3 hours', now() - interval '1 day 1 hour', 120, 10, 20, 0, 20, 'paid', 'cash', now() - interval '1 day 1 hour', 1),
 ('c0000000-0000-0000-0000-000000000002', now() - interval '4 hours', now() - interval '2 hours 40 minutes', 80, 10, 13.33, 0, 13.33, 'unpaid', NULL, NULL, NULL);
INSERT INTO public.cowork_sessions (visitor_id, check_in, hourly_rate, status) VALUES
 ('c0000000-0000-0000-0000-000000000003', now() - interval '45 minutes', 10, 'open');
