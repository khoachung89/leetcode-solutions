from typing import List


class Solution:
    def smallestRangeI(self, nums: List[int], k: int) -> int:
        # raise the minimum by k and lower the maximum by k; the gap cannot go below 0
        return max(0, max(nums) - min(nums) - 2 * k)
