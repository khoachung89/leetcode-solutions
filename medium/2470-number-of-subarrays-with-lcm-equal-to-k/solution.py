from math import gcd
from typing import List


class Solution:
    def subarrayLCM(self, nums: List[int], k: int) -> int:
        count = 0
        for i in range(len(nums)):
            lcm = 1
            for j in range(i, len(nums)):
                lcm = lcm // gcd(lcm, nums[j]) * nums[j]
                # The LCM only grows; once it no longer divides k it never will.
                if k % lcm != 0:
                    break
                if lcm == k:
                    count += 1
        return count
