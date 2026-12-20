export function areAlmostEqual(s1: string, s2: string): boolean {
  const diff: number[] = [];
  for (let i = 0; i < s1.length; i++) {
    if (s1[i] !== s2[i]) {
      diff.push(i);
      if (diff.length > 2) return false;
    }
  }
  if (diff.length === 0) return true;
  if (diff.length !== 2) return false;
  const [i, j] = diff;
  return s1[i] === s2[j] && s1[j] === s2[i];
}
