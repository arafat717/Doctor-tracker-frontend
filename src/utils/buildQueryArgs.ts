export interface QueryArg {
  name: string;
  value: string;
}

/**
 * Converts a filters object into the [{ name, value }] shape
 * `getAllDoctors` expects, dropping empty/undefined values so
 * we never send `?search=&hospital=` noise to the backend.
 */
export function buildQueryArgs(
  filters: Record<string, string | number | undefined | null>,
): QueryArg[] {
  return Object.entries(filters)
    .filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    )
    .map(([name, value]) => ({ name, value: String(value) }));
}
