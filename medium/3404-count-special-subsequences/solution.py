from math import gcd
from typing import List


class Solution:
    def numberOfSubsequences(self, nums: List[int]) -> int:
        n = len(nums)
        ratios = {}  # reduced fraction nums[p] / nums[q] -> count, over pairs with q <= r - 2
        total = 0
        for r in range(4, n - 2):
            q = r - 2  # the newest q that becomes legal for this r
            for p in range(q - 1):
                g = gcd(nums[p], nums[q])
                key = (nums[p] // g, nums[q] // g)
                ratios[key] = ratios.get(key, 0) + 1
            for s in range(r + 2, n):
                g = gcd(nums[s], nums[r])
                total += ratios.get((nums[s] // g, nums[r] // g), 0)
        return total
