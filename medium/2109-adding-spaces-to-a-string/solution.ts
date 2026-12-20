export function addSpaces(s: string, spaces: number[]): string {
  const parts: string[] = [];
  let prev = 0;
  for (const idx of spaces) {
    // spaces is strictly increasing
    parts.push(s.slice(prev, idx));
    prev = idx;
  }
  parts.push(s.slice(prev));
  return parts.join(" ");
}
