from typing import List


class Solution:
    def maximizeSum(self, nums: List[int], k: int) -> int:
        total = sum(nums)
        # Gain of rearranging one number: digits sorted from largest to smallest, minus the original.
        gains = sorted((int("".join(sorted(str(x), reverse=True))) - x for x in nums), reverse=True)
        return total + sum(gains[:k])
