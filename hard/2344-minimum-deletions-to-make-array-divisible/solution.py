from math import gcd
from typing import List


class Solution:
    def minOperations(self, nums: List[int], numsDivide: List[int]) -> int:
        g = 0
        for x in numsDivide:
            g = gcd(g, x)
        # the smallest kept element must divide g; pick the smallest such value
        best = None
        for x in nums:
            if g % x == 0 and (best is None or x < best):
                best = x
        if best is None:
            return -1
        return sum(1 for x in nums if x < best)
