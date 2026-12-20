import { Master } from "../../tools/ts/structures";

/**
 * LeetCode's Master API (the test harness passes one in):
 * class Master { guess(word: string): number }  // matching positions, -1 if word is not in the list
 */
export function findSecretWord(words: string[], master: Master): void {
  const matches = (a: string, b: string): number => {
    let m = 0;
    for (let i = 0; i < a.length; i++) if (a[i] === b[i]) m++;
    return m;
  };
  const size = words.length ? words[0].length : 0;
  let candidates = [...words]; // words still consistent with every reply
  while (candidates.length) {
    // Minimax: pick the word whose largest group of candidates (grouped by the reply it would get)
    // is smallest. Any word may be the probe while more than two candidates remain; on a tie a
    // candidate is preferred, because it might be the secret itself.
    const pool = candidates.length > 2 ? words : candidates;
    const alive = new Set(candidates);
    let best = pool[0];
    let bestWorst = Infinity;
    let bestOutside = true;
    for (const w of pool) {
      const groups: number[] = new Array(size + 1).fill(0);
      for (const v of candidates) groups[matches(w, v)]++;
      const worst = Math.max(...groups);
      const outside = !alive.has(w);
      if (worst < bestWorst || (worst === bestWorst && bestOutside && !outside)) {
        best = w;
        bestWorst = worst;
        bestOutside = outside;
      }
    }
    const m = master.guess(best);
    if (m === size) return;
    // The secret shares exactly m positions with the probe.
    const probe = best;
    candidates = candidates.filter((v) => v !== probe && matches(probe, v) === m);
  }
}
