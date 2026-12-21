from typing import List


class Solution:
    def sumOfPower(self, nums: List[int], k: int) -> int:
        MOD = 10**9 + 7
        # ways[s]: over pairs (outer subsequence, inner subset of it), how many have inner sum s
        ways = [1] + [0] * k
        for x in nums:
            for s in range(k, -1, -1):
                # x outside the outer one, or in it but not in the inner subset: 2 ways
                # x in both: comes from inner sum s - x
                ways[s] = (2 * ways[s] + (ways[s - x] if s >= x else 0)) % MOD
        return ways[k]
