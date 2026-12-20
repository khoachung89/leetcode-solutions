export function restoreString(s: string, indices: number[]): string {
  const out = new Array<string>(s.length);
  for (let k = 0; k < s.length; k++) out[indices[k]] = s[k]; // the character goes straight to its target slot
  return out.join("");
}
