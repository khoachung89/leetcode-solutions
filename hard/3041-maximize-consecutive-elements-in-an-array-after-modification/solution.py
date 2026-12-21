from typing import List


class Solution:
    def maxSelectedElements(self, nums: List[int]) -> int:
        # dp[v] = longest run of consecutive values ending at v built so far
        dp = {}
        best = 0
        for x in sorted(nums):
            # use x as x + 1 first, so it reads dp[x] from before x is counted
            dp[x + 1] = max(dp.get(x + 1, 0), dp.get(x, 0) + 1)
            dp[x] = max(dp.get(x, 0), dp.get(x - 1, 0) + 1)
            best = max(best, dp[x], dp[x + 1])
        return best
