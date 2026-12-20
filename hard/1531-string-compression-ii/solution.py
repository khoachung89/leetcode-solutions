class Solution:
    def getLengthOfOptimalCompression(self, s: str, k: int) -> int:
        n = len(s)

        def run_len(c: int) -> int:
            # Encoded length of a run of c equal characters.
            if c == 1:
                return 1
            if c < 10:
                return 2
            if c < 100:
                return 3
            return 4

        # dp[i][r] = shortest encoding of s[i:] when up to r deletions remain.
        INF = float("inf")
        dp = [[INF] * (k + 1) for _ in range(n + 1)]
        for r in range(k + 1):
            dp[n][r] = 0
        for i in range(n - 1, -1, -1):
            for r in range(k + 1):
                best = dp[i + 1][r - 1] if r > 0 else INF  # delete s[i]
                same = 0
                deleted = 0
                # Keep s[i] as the start of a run; delete every other char up to j.
                for j in range(i, n):
                    if s[j] == s[i]:
                        same += 1
                    else:
                        deleted += 1
                        if deleted > r:
                            break
                    best = min(best, run_len(same) + dp[j + 1][r - deleted])
                dp[i][r] = best
        return dp[0][k]
