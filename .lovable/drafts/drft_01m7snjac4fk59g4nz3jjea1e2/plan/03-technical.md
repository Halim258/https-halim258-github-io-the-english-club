## Technical details

- **Data** (one migration, with grants and row-level security limited to admins via `has_role(auth.uid(),'admin')`):
  - `cowork_visitors`: name, a unique normalised phone, notes.
  - `cowork_sessions`: visitor, check-in and check-out times, minutes, the hourly rate saved at check-in, time cost, drinks total, grand total, status (open, unpaid or paid), payment method, paid time and receipt number.
  - `cowork_session_items`: session, a café menu item reference, plus a copy of its name and price at the moment it was added, and the quantity.
  - `cowork_settings`: a single row holding the hourly rate (default 10).
- **Pricing**: checkout runs in a security-definer database function (`cowork_checkout`). Time cost = minutes / 60 x the saved hourly rate, rounded to 2 decimals. The function adds the drinks and saves all the totals, so a bill can't be changed from the browser. Payment goes through `cowork_mark_paid`.
- **Interface**: a new admin tab, `src/components/admin/cowork/` (Dashboard, Visitors and history, Session panel, Reports, Settings), with a live timer that updates every second. The receipt prints from a print-styled pop-up. The tables switch to compact cards on phones, in the Heritage style.
- **Example data**: a few visitors and sessions for this draft only.
- **Tests**: exact-minute pricing (80 min at 10 EGP = 13.33) and the bill total (time plus drinks).
