export function thousandSeparator(n: number): string {
  const s = String(n);
  const parts: string[] = [];
  // Walk from the right end, cutting off three digits at a time.
  let end = s.length;
  while (end > 3) {
    parts.push(s.slice(end - 3, end));
    end -= 3;
  }
  parts.push(s.slice(0, end));
  return parts.reverse().join(".");
}
