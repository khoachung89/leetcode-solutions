from typing import List


class Solution:
    def maxSumAfterPartitioning(self, arr: List[int], k: int) -> int:
        n = len(arr)
        # dp[i]: best total for the prefix arr[:i].
        dp = [0] * (n + 1)
        for i in range(1, n + 1):
            peak = 0
            # The last block is arr[i-length : i].
            for length in range(1, min(k, i) + 1):
                peak = max(peak, arr[i - length])
                dp[i] = max(dp[i], dp[i - length] + peak * length)
        return dp[n]
