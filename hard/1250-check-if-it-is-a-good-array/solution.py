from math import gcd
from typing import List


class Solution:
    def isGoodArray(self, nums: List[int]) -> bool:
        g = 0
        for x in nums:
            g = gcd(g, x)
            if g == 1:
                return True  # gcd can only shrink, so 1 is final
        return g == 1
