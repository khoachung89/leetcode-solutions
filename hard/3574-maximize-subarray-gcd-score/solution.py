from math import gcd
from typing import List


class Solution:
    def maxGCDScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        # exponent of 2 in each number
        twos = [(x & -x).bit_length() - 1 for x in nums]
        best = 0
        for l in range(n):
            g = 0
            low = 64  # smallest power of two in the window
            cnt = 0   # how many elements have that smallest power
            for r in range(l, n):
                g = gcd(g, nums[r])
                t = twos[r]
                if t < low:
                    low, cnt = t, 1
                elif t == low:
                    cnt += 1
                # doubling every element with the smallest power of two doubles the gcd
                score = (r - l + 1) * g * (2 if cnt <= k else 1)
                if score > best:
                    best = score
        return best
