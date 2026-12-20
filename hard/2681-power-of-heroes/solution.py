from typing import List


class Solution:
    def sumOfPower(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        nums = sorted(nums)
        total = 0
        # s = sum over earlier j of nums[j] * 2^(i-j-1): the minima of all groups
        # whose largest earlier member is nums[i-1] or smaller, weighted by count.
        s = 0
        for x in nums:
            total = (total + x * x % MOD * (s + x)) % MOD
            s = (2 * s + x) % MOD
        return total
