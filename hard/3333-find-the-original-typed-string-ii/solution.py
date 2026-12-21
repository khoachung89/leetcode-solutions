MOD = 10**9 + 7


class Solution:
    def possibleStringCount(self, word: str, k: int) -> int:
        runs = []
        i = 0
        while i < len(word):
            j = i
            while j < len(word) and word[j] == word[i]:
                j += 1
            runs.append(j - i)
            i = j
        total = 1
        for r in runs:
            total = total * r % MOD
        m = len(runs)
        if m >= k:
            return total  # every choice already has length >= m >= k
        # Count choices whose length is below k. Each run keeps 1 letter plus 0..r-1 extras;
        # the extras must total at most k - 1 - m.
        limit = k - 1 - m
        dp = [1] + [0] * limit  # dp[e] = ways to use exactly e extras so far
        for r in runs:
            pre = [0] * (limit + 2)
            for e in range(limit + 1):
                pre[e + 1] = (pre[e] + dp[e]) % MOD
            # new[e] = dp[e] + dp[e-1] + ... + dp[e-(r-1)]
            dp = [(pre[e + 1] - pre[max(0, e - r + 1)]) % MOD for e in range(limit + 1)]
        return (total - sum(dp)) % MOD
