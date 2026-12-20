from typing import List


class Solution:
    def increasingTriplet(self, nums: List[int]) -> bool:
        first = second = float("inf")
        for x in nums:
            if x <= first:
                first = x  # smallest value seen so far
            elif x <= second:
                second = x  # smallest value that has something smaller before it
            else:
                return True  # x > second > (some earlier) first
        return False
