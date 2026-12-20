from math import gcd
from typing import List


class Solution:
    def subarrayGCD(self, nums: List[int], k: int) -> int:
        count = 0
        n = len(nums)
        for i in range(n):
            g = 0
            for j in range(i, n):
                g = gcd(g, nums[j])
                if g % k:
                    break  # the gcd only shrinks: k can no longer divide it
                if g == k:
                    count += 1
        return count
