export function countKeyChanges(s: string): number {
  const t = s.toLowerCase(); // case does not change the key
  let changes = 0;
  for (let i = 1; i < t.length; i++) if (t[i] !== t[i - 1]) changes++;
  return changes;
}
