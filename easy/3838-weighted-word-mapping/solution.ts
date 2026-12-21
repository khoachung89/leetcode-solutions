export function mapWordWeights(words: string[], weights: number[]): string {
  let out = "";
  for (const w of words) {
    let total = 0;
    for (const c of w) total += weights[c.charCodeAt(0) - 97];
    out += String.fromCharCode(122 - (total % 26));
  }
  return out;
}
