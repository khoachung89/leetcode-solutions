from typing import List


class Solution:
    def sumOfSquares(self, nums: List[int]) -> int:
        n = len(nums)
        # positions are 1-based: position i is special when it divides n
        return sum(nums[i - 1] ** 2 for i in range(1, n + 1) if n % i == 0)
