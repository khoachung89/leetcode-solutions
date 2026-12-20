from typing import List


class Solution:
    def maxProductDifference(self, nums: List[int]) -> int:
        # Track the two largest and the two smallest values in one pass.
        big1 = big2 = 0
        small1 = small2 = float("inf")
        for x in nums:
            if x > big1:
                big1, big2 = x, big1
            elif x > big2:
                big2 = x
            if x < small1:
                small1, small2 = x, small1
            elif x < small2:
                small2 = x
        return big1 * big2 - small1 * small2
