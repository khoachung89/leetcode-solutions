from typing import List


class Solution:
    def canAliceWin(self, nums: List[int]) -> bool:
        single = sum(x for x in nums if x < 10)
        double = sum(nums) - single
        # Alice takes the larger group; she loses only when the two are equal
        return single != double
