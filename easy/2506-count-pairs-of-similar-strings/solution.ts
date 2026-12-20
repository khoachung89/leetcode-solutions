export function similarPairs(words: string[]): number {
  const count = new Map<number, number>(); // letter-set mask -> words seen so far
  let pairs = 0;
  for (const w of words) {
    let mask = 0;
    for (let i = 0; i < w.length; i++) mask |= 1 << (w.charCodeAt(i) - 97);
    const c = count.get(mask) ?? 0;
    pairs += c;
    count.set(mask, c + 1);
  }
  return pairs;
}
