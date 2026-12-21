from typing import List

MOD = 10**9 + 7


class Solution:
    def maxValue(self, nums1: List[int], nums0: List[int]) -> int:
        n = len(nums1)
        # all-ones segments first, then more ones first, then fewer zeros first
        order = sorted(range(n), key=lambda i: (nums0[i] > 0, -nums1[i], nums0[i]))
        value = 0
        for i in order:
            for _ in range(nums1[i]):
                value = (value * 2 + 1) % MOD
            for _ in range(nums0[i]):
                value = value * 2 % MOD
        return value
