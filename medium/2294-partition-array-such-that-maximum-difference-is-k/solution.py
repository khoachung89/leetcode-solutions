from typing import List


class Solution:
    def partitionArray(self, nums: List[int], k: int) -> int:
        groups = 0
        start = None  # smallest value of the current group
        for x in sorted(nums):
            if start is None or x - start > k:
                groups += 1
                start = x
        return groups
