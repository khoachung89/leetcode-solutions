from typing import List


class Solution:
    def mostCompetitive(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        stack: List[int] = []
        for i, x in enumerate(nums):
            # Drop a larger value on top as long as enough elements remain
            # (the rest of the stack plus nums[i:]) to still reach length k.
            while stack and stack[-1] > x and len(stack) - 1 + (n - i) >= k:
                stack.pop()
            if len(stack) < k:
                stack.append(x)
        return stack
