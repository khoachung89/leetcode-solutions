from typing import List


class Solution:
    def maxDistinctElements(self, nums: List[int], k: int) -> int:
        count = 0
        last = float("-inf")  # largest value used so far
        for x in sorted(nums):
            candidate = max(last + 1, x - k)
            if candidate <= x + k:
                count += 1
                last = candidate
        return count
