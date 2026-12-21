from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        stack = []  # strictly increasing values still "open"
        ops = 0
        for x in nums:
            while stack and stack[-1] > x:
                stack.pop()
            if x > 0 and (not stack or stack[-1] < x):
                ops += 1
                stack.append(x)
        return ops
