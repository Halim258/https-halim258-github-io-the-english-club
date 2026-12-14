/**
 * Load every row of a query by paging with .range(), past the 1,000-row API cap.
 * Pass a factory that builds a fresh query (select + filters + order) each call.
 * The order must be unique (add .order("id") as a tiebreak), or rows can repeat or go missing between pages.
 */
export async function fetchAllRows<T = any>(
  build: () => any,
  pageSize = 1000,
): Promise<{ data: T[]; error: any }> {
  const all: T[] = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await build().range(from, from + pageSize - 1);
    if (error) return { data: all, error };
    const rows = (data || []) as T[];
    all.push(...rows);
    if (rows.length < pageSize) break;
  }
  return { data: all, error: null };
}
