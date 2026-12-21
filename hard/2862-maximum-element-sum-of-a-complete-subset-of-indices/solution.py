from typing import List


class Solution:
    def maximumSum(self, nums: List[int]) -> int:
        n = len(nums)
        best = 0
        # Every complete set is {s * j^2} for one square-free s (indices are 1-based).
        # Walking every s (square-free or not) only adds subsets of those groups, so the max is the same.
        for s in range(1, n + 1):
            total = 0
            j = 1
            while s * j * j <= n:
                total += nums[s * j * j - 1]
                j += 1
            best = max(best, total)
        return best
