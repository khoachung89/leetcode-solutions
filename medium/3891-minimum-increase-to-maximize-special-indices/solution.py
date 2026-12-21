from typing import List


class Solution:
    def minIncrease(self, nums: List[int]) -> int:
        n = len(nums)

        def cost(i):
            return max(0, max(nums[i - 1], nums[i + 1]) + 1 - nums[i])

        if n % 2 == 1:
            # the only way to reach (n - 1) / 2 peaks: every odd index
            return sum(cost(i) for i in range(1, n - 1, 2))
        # even n: (n - 2) / 2 peaks; odd indices up to 2t - 1, then even ones from 2t + 2
        m = (n - 2) // 2
        suffix = sum(cost(i) for i in range(2, n - 1, 2))  # t = 0: all even indices
        best = suffix
        prefix = 0
        for t in range(1, m + 1):
            prefix += cost(2 * t - 1)
            suffix -= cost(2 * t)
            best = min(best, prefix + suffix)
        return best
