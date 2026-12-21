from typing import List


class Solution:
    def minimumOperations(self, nums: List[int]) -> int:
        # remainder 1 or 2 is always one step from a multiple of 3
        return sum(1 for x in nums if x % 3 != 0)
