from math import gcd
from typing import List


class Solution:
    def maxLength(self, nums: List[int]) -> int:
        # values are at most 10, so lcm <= 2520 and gcd <= 10: once the product
        # passes 25200 no longer subarray from this start can match
        LIMIT = 2520 * 10
        ans = 0
        n = len(nums)
        for i in range(n):
            prod, g, l = 1, 0, 1
            for j in range(i, n):
                prod *= nums[j]
                if prod > LIMIT:
                    break
                g = gcd(g, nums[j])
                l = l * nums[j] // gcd(l, nums[j])
                if prod == l * g:
                    ans = max(ans, j - i + 1)
        return ans
