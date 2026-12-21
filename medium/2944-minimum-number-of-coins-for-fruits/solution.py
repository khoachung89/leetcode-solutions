from typing import List


class Solution:
    def minimumCoins(self, prices: List[int]) -> int:
        n = len(prices)
        # dp[i] (1-based): fewest coins to own fruits i..n when fruit i is bought.
        # Buying fruit i makes fruits i+1..2i free, so the next purchase j lies in
        # i+1..2i+1; j = n+1 means nothing is left to buy (dp[n+1] = 0).
        dp = [0] * (n + 2)
        window = [0] * (n + 2)  # deque of indexes, dp increasing from head to tail
        head, tail = 0, 0
        for i in range(n, 0, -1):
            j = i + 1
            while tail > head and dp[window[tail - 1]] >= dp[j]:
                tail -= 1
            window[tail] = j
            tail += 1
            while window[head] > 2 * i + 1:
                head += 1  # too far to the right to be the next purchase
            dp[i] = prices[i - 1] + dp[window[head]]
        return dp[1]
