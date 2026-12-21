from math import gcd
from typing import List


class Solution:
    def maxPairStrength(self, nums: List[int]) -> int:
        # a * b / gcd(a, b)^2 = (a / g) * (b / g): the product of the two coprime cofactors.
        n = len(nums)
        best = 0
        for i in range(n):
            a = nums[i]
            for j in range(i + 1, n):
                b = nums[j]
                g = gcd(a, b)
                s = (a // g) * (b // g)
                if s > best:
                    best = s
        return best
