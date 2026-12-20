from typing import List


class Solution:
    def maxSizeSlices(self, slices: List[int]) -> int:
        pick = len(slices) // 3

        def best(arr: List[int]) -> int:
            # dp[i][j]: best sum from the first i slices taking at most j, no two adjacent.
            m = len(arr)
            dp = [[0] * (pick + 1) for _ in range(m + 1)]
            for i in range(1, m + 1):
                for j in range(1, pick + 1):
                    take = (dp[i - 2][j - 1] if i >= 2 else 0) + arr[i - 1]
                    dp[i][j] = max(dp[i - 1][j], take)
            return dp[m][pick]

        # On the circle the first and the last slice are neighbours: drop one of them.
        return max(best(slices[1:]), best(slices[:-1]))
