from typing import List


class Solution:
    def maximumScore(self, nums: List[int]) -> int:
        n = len(nums)
        # suffix_min[i] = min(nums[i:])
        suffix_min = nums[:]
        for i in range(n - 2, -1, -1):
            suffix_min[i] = min(nums[i], suffix_min[i + 1])
        best = None
        prefix = 0
        for i in range(n - 1):
            prefix += nums[i]
            score = prefix - suffix_min[i + 1]
            if best is None or score > best:
                best = score
        return best
