from typing import List


class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        best = len(nums) + 1
        window = 0
        left = 0
        for right, x in enumerate(nums):
            window += x
            # shrink while the window still reaches the target
            while window >= target:
                best = min(best, right - left + 1)
                window -= nums[left]
                left += 1
        return best if best <= len(nums) else 0
