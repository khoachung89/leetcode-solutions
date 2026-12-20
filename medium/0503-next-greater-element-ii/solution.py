from typing import List


class Solution:
    def nextGreaterElements(self, nums: List[int]) -> List[int]:
        # Walk the array twice (index i % n) so every element also sees the ones
        # before it. The stack holds indices still waiting for a greater value,
        # their values decreasing from bottom to top.
        n = len(nums)
        result = [-1] * n
        stack: List[int] = []
        for i in range(2 * n):
            x = nums[i % n]
            while stack and nums[stack[-1]] < x:
                result[stack.pop()] = x
            if i < n:
                stack.append(i)  # the second pass only answers, never waits
        return result
