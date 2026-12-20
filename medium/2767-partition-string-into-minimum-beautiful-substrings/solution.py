class Solution:
    def minimumBeautifulSubstrings(self, s: str) -> int:
        powers = set()
        p = 1
        while p < (1 << 15):
            powers.add(p)
            p *= 5
        n = len(s)
        INF = n + 1
        dp = [INF] * (n + 1)  # dp[i] = fewest pieces for the prefix s[:i]
        dp[0] = 0
        for j in range(n):
            if dp[j] == INF or s[j] == "0":
                continue  # unreachable start, or a piece with a leading zero
            value = 0
            for i in range(j, n):
                value = value * 2 + (1 if s[i] == "1" else 0)
                if value in powers:
                    dp[i + 1] = min(dp[i + 1], dp[j] + 1)
        return dp[n] if dp[n] != INF else -1
