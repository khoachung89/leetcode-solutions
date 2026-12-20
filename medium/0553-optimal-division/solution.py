from typing import List


class Solution:
    def optimalDivision(self, nums: List[int]) -> str:
        parts = [str(x) for x in nums]
        if len(parts) <= 2:
            return "/".join(parts)
        # Keep the first number as numerator and divide it by the smallest
        # possible denominator: nums[1] divided by every other number.
        return parts[0] + "/(" + "/".join(parts[1:]) + ")"
