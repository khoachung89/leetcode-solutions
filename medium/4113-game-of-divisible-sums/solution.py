from typing import List


class Solution:
    def maxDifference(self, nums: List[int]) -> int:
        n = len(nums)
        # dp[i]: (score of the player to move) - (score of the other one)
        # when nums[i:] is left. Two values ahead are enough.
        d1 = d2 = 0  # dp[i + 1], dp[i + 2]
        for i in range(n - 1, -1, -1):
            s = nums[i]
            best = s - d1 if s % 3 == 0 else s + d1
            if i + 1 < n:
                s2 = s + nums[i + 1]
                cand = s2 - d2 if s2 % 3 == 0 else s2 + d2
                best = max(best, cand)
            d1, d2 = best, d1
        return d1
