export function makeFancyString(s: string): string {
  const out: string[] = [];
  for (const ch of s) {
    // skip a character that would make three equal in a row
    const k = out.length;
    if (k >= 2 && out[k - 1] === ch && out[k - 2] === ch) continue;
    out.push(ch);
  }
  return out.join("");
}
