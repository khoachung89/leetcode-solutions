export function oddString(words: string[]): string {
  const key = (w: string): string => {
    const d: number[] = [];
    for (let i = 0; i + 1 < w.length; i++) d.push(w.charCodeAt(i + 1) - w.charCodeAt(i));
    return d.join(",");
  };
  const groups = new Map<string, string[]>(); // difference array -> words that have it
  for (const w of words) {
    const k = key(w);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(w);
  }
  for (const ws of groups.values()) if (ws.length === 1) return ws[0];
  return "";
}
