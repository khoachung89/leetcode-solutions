from typing import List


class Solution:
    def maxSumMinProduct(self, nums: List[int]) -> int:
        n = len(nums)
        prefix = [0] * (n + 1)
        for i, x in enumerate(nums):
            prefix[i + 1] = prefix[i] + x
        best = 0
        stack = []  # indexes with strictly increasing values
        for i in range(n + 1):
            cur = nums[i] if i < n else 0  # sentinel 0 flushes the stack
            while stack and nums[stack[-1]] >= cur:
                k = stack.pop()
                # nums[k] is the minimum of the widest window (left, i - 1)
                left = stack[-1] + 1 if stack else 0
                best = max(best, nums[k] * (prefix[i] - prefix[left]))
            stack.append(i)
        return best % 1_000_000_007
