from typing import List


class Solution:
    def minimumOperations(self, nums: List[int]) -> int:
        # Each operation removes exactly one distinct positive value.
        return len({x for x in nums if x > 0})
