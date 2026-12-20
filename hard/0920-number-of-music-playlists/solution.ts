export function numMusicPlaylists(n: number, goal: number, k: number): number {
  const MOD = 1000000007;
  // dp[j] = playlists of the current length that use exactly j distinct songs
  let dp = new Array<number>(n + 1).fill(0);
  dp[0] = 1;
  for (let len = 0; len < goal; len++) {
    const nxt = new Array<number>(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      // values stay below 1e9+7 and multipliers below 101, so products fit in a double exactly
      const newSong = (dp[j - 1] * (n - j + 1)) % MOD;
      const replay = j > k ? (dp[j] * (j - k)) % MOD : 0;
      nxt[j] = (newSong + replay) % MOD;
    }
    dp = nxt;
  }
  return dp[n];
}
