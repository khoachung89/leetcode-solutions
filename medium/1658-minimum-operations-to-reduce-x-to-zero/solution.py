from typing import List


class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        # Removing from both ends = keeping one middle block with sum total - x.
        target = sum(nums) - x
        if target < 0:
            return -1
        n = len(nums)
        best = -1  # longest window with sum == target
        window = 0
        left = 0
        for right in range(n):
            window += nums[right]
            while window > target:
                window -= nums[left]
                left += 1
            if window == target:
                best = max(best, right - left + 1)
        return -1 if best == -1 else n - best
