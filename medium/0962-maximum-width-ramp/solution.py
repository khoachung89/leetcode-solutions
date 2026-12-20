from typing import List


class Solution:
    def maxWidthRamp(self, nums: List[int]) -> int:
        # Only indexes that are new minimums (from the left) can be the best start.
        stack = []  # indexes with strictly decreasing values
        for i, x in enumerate(nums):
            if not stack or x < nums[stack[-1]]:
                stack.append(i)
        best = 0
        # Scan ends from the right; each start popped has found its farthest end.
        for j in range(len(nums) - 1, -1, -1):
            while stack and nums[stack[-1]] <= nums[j]:
                best = max(best, j - stack.pop())
        return best
