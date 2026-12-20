from typing import List


class Solution:
    def stoneGameVII(self, stones: List[int]) -> int:
        n = len(stones)
        prefix = [0] * (n + 1)
        for i, s in enumerate(stones):
            prefix[i + 1] = prefix[i] + s
        # dp[j] = best score difference (mover minus other) on stones[i..j]
        dp = [0] * n
        for i in range(n - 2, -1, -1):
            for j in range(i + 1, n):
                take_left = prefix[j + 1] - prefix[i + 1] - dp[j]      # remove i, keep i+1..j
                take_right = prefix[j] - prefix[i] - dp[j - 1]         # remove j, keep i..j-1
                dp[j] = max(take_left, take_right)
        return dp[n - 1]
