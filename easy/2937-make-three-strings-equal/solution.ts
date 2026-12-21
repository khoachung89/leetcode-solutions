export function findMinimumOperations(s1: string, s2: string, s3: string): number {
  // Deleting from the right keeps only prefixes, so the strings can only
  // meet on a common prefix; keep the longest one.
  const m = Math.min(s1.length, s2.length, s3.length);
  let k = 0;
  while (k < m && s1[k] === s2[k] && s2[k] === s3[k]) k++;
  if (k === 0) return -1; // the strings may not become empty
  return s1.length + s2.length + s3.length - 3 * k;
}
