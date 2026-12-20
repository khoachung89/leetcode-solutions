from typing import List


class Solution:
    def lenLongestFibSubseq(self, arr: List[int]) -> int:
        n = len(arr)
        index = {x: i for i, x in enumerate(arr)}
        # dp[j][k]: length of the longest Fibonacci-like run ending with arr[j], arr[k] (j < k).
        dp = [[2] * n for _ in range(n)]
        best = 0
        for k in range(n):
            for j in range(k):
                prev = arr[k] - arr[j]
                # The element before arr[j] must be smaller than arr[j] (strictly increasing array).
                if prev < arr[j] and prev in index:
                    dp[j][k] = dp[index[prev]][j] + 1
                    best = max(best, dp[j][k])
        return best  # stays 0 when no run of length >= 3 exists
