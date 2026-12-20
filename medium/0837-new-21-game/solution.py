class Solution:
    def new21Game(self, n: int, k: int, maxPts: int) -> float:
        # Every final score is below k + maxPts; if all of them are <= n the answer is 1.
        if k == 0 or n >= k - 1 + maxPts:
            return 1.0
        # dp[i] = probability that the score is ever exactly i.
        dp = [0.0] * (n + 1)
        dp[0] = 1.0
        window = 1.0  # sum of dp[j] for the scores j < k that can reach i in one draw
        result = 0.0
        for i in range(1, n + 1):
            dp[i] = window / maxPts
            if i < k:
                window += dp[i]  # still drawing from i
            else:
                result += dp[i]  # stopped at i, which is <= n
            if i - maxPts >= 0 and i - maxPts < k:
                window -= dp[i - maxPts]  # i - maxPts is too far to reach i + 1
        return result
