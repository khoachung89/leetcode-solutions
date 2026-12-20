export function licenseKeyFormatting(s: string, k: number): string {
  const chars = s.replace(/-/g, "").toUpperCase();
  // Only the first group may be short, so cut groups from the right end.
  const first = chars.length % k || k;
  const groups: string[] = chars.length ? [chars.slice(0, first)] : [];
  for (let i = first; i < chars.length; i += k) groups.push(chars.slice(i, i + k));
  return groups.join("-");
}
