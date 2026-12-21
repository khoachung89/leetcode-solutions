export function minimumOperationsToMakeKPeriodic(word: string, k: number): number {
  const count = new Map<string, number>();
  let best = 0;
  for (let i = 0; i < word.length; i += k) {
    const block = word.substring(i, i + k);
    const c = (count.get(block) ?? 0) + 1;
    count.set(block, c);
    if (c > best) best = c;
  }
  return word.length / k - best;
}
