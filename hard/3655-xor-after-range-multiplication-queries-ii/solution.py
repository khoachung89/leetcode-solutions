from math import isqrt
from typing import List

MOD = 10**9 + 7


class Solution:
    def xorAfterQueries(self, nums: List[int], queries: List[List[int]]) -> int:
        n = len(nums)
        nums = nums[:]
        block = max(1, isqrt(n))
        small = {}  # step k -> queries with that small step
        for l, r, k, v in queries:
            if k >= block:
                for idx in range(l, r + 1, k):
                    nums[idx] = nums[idx] * v % MOD
            else:
                small.setdefault(k, []).append((l, r, v))
        for k, qs in small.items():
            # multiplicative difference array along each residue chain of step k
            diff = [1] * n
            for l, r, v in qs:
                diff[l] = diff[l] * v % MOD
                stop = l + (r - l) // k * k + k
                if stop < n:
                    diff[stop] = diff[stop] * pow(v, MOD - 2, MOD) % MOD
            for i in range(n):
                if i >= k:
                    diff[i] = diff[i] * diff[i - k] % MOD
                if diff[i] != 1:
                    nums[i] = nums[i] * diff[i] % MOD
        ans = 0
        for x in nums:
            ans ^= x
        return ans
