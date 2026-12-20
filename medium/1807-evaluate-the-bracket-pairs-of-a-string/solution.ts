export function evaluate(s: string, knowledge: string[][]): string {
  const known = new Map<string, string>();
  for (const [k, v] of knowledge) known.set(k, v);
  const out: string[] = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === "(") {
      const j = s.indexOf(")", i);
      out.push(known.get(s.slice(i + 1, j)) ?? "?");
      i = j + 1;
    } else {
      out.push(s[i]);
      i++;
    }
  }
  return out.join("");
}
