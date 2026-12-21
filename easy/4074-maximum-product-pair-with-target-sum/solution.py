from typing import List


class Solution:
    def maxProductPair(self, nums: List[int], target: int) -> List[int]:
        first = {}
        for i, x in enumerate(nums):
            first.setdefault(x, i)
        best = None
        ans = [-1, -1]
        for i, x in enumerate(nums):
            y = target - x
            if x > y and y in first and (best is None or x * y > best):
                best = x * y
                ans = [i, first[y]]
        return ans
