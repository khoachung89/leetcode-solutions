from typing import List


class Solution:
    def maximumOr(self, nums: List[int], k: int) -> int:
        n = len(nums)
        # suffix[i] = OR of nums[i:]
        suffix = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            suffix[i] = suffix[i + 1] | nums[i]
        best = 0
        prefix = 0  # OR of nums[:i]
        for i, x in enumerate(nums):
            # Spend all k doublings on nums[i].
            best = max(best, prefix | (x << k) | suffix[i + 1])
            prefix |= x
        return best
