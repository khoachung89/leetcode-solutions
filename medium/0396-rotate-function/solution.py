from typing import List


class Solution:
    def maxRotateFunction(self, nums: List[int]) -> int:
        n = len(nums)
        total = sum(nums)
        f = sum(i * x for i, x in enumerate(nums))
        best = f
        # Rotating once adds total to F and moves the last element
        # from weight n-1 to weight 0: F(k) = F(k-1) + total - n * nums[n-k].
        for k in range(1, n):
            f += total - n * nums[n - k]
            best = max(best, f)
        return best
