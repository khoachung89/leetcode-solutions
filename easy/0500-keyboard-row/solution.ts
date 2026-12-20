export function findWords(words: string[]): string[] {
  const rowOf = new Map<string, number>();
  ["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((keys, r) => {
    for (const ch of keys) rowOf.set(ch, r);
  });
  return words.filter((w) => {
    const rows = new Set<number>();
    for (const ch of w.toLowerCase()) rows.add(rowOf.get(ch)!);
    return rows.size === 1;
  });
}
