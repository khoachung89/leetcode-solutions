export function divideString(s: string, k: number, fill: string): string[] {
  const groups: string[] = [];
  for (let i = 0; i < s.length; i += k) {
    const part = s.slice(i, i + k);
    groups.push(part + fill.repeat(k - part.length));
  }
  return groups;
}
