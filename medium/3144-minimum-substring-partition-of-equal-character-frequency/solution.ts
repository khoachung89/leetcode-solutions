export function minimumSubstringsInPartition(s: string): number {
  const n = s.length;
  const dp = new Array<number>(n + 1).fill(n); // dp[i]: fewest pieces for s[0..i)
  dp[0] = 0;
  const cnt = new Array<number>(26);
  for (let i = 1; i <= n; i++) {
    cnt.fill(0);
    let distinct = 0, most = 0;
    for (let j = i - 1; j >= 0; j--) {
      const c = s.charCodeAt(j) - 97;
      if (cnt[c] === 0) distinct++;
      cnt[c]++;
      if (cnt[c] > most) most = cnt[c];
      if (most * distinct === i - j && dp[j] + 1 < dp[i]) dp[i] = dp[j] + 1;
    }
  }
  return dp[n];
}
