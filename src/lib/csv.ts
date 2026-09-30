/**
 * Escape one CSV cell and neutralize spreadsheet formulas.
 * Values starting with = + - @ (or tab / carriage return) are prefixed with a
 * single quote so Excel / Sheets show them as text instead of running them.
 */
export function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export function csvRow(values: unknown[]): string {
  return values.map(csvCell).join(",");
}
