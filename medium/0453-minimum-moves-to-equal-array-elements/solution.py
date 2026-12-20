from typing import List


class Solution:
    def minMoves(self, nums: List[int]) -> int:
        # Raising n - 1 elements by 1 changes the differences exactly like lowering one element by 1,
        # so the answer is how far every element is above the minimum.
        low = min(nums)
        return sum(x - low for x in nums)
