export function distinctSubseqII(s: string): number {
  const MOD = 1000000007;
  const end: number[] = new Array(26).fill(0); // end[c] = distinct non-empty subsequences ending with letter c
  let total = 0; // sum of end[]
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    // every distinct subsequence so far (plus the empty one) extended by this letter
    const added = (total + 1) % MOD;
    total = (((total - end[c] + added) % MOD) + MOD) % MOD;
    end[c] = added;
  }
  return total;
}
