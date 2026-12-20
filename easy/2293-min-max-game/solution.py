from typing import List


class Solution:
    def minMaxGame(self, nums: List[int]) -> int:
        nums = list(nums)
        n = len(nums)
        while n > 1:
            half = n // 2
            for i in range(half):
                a, b = nums[2 * i], nums[2 * i + 1]
                # even slots keep the smaller of the pair, odd slots the larger
                nums[i] = min(a, b) if i % 2 == 0 else max(a, b)
            n = half
        return nums[0]
