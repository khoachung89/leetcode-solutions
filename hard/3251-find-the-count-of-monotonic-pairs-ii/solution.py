from typing import List


class Solution:
    def countOfPairs(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        # Forced rises of arr1 use up part of the room; m is the free room left.
        m = nums[-1]
        for i in range(1, n):
            m -= max(0, nums[i] - nums[i - 1])
        if m < 0:
            return 0
        # Count non-decreasing sequences of length n with values in [0, m]: C(m + n, n).
        num = den = 1
        for k in range(1, n + 1):
            num = num * (m + k) % MOD
            den = den * k % MOD
        return num * pow(den, MOD - 2, MOD) % MOD
