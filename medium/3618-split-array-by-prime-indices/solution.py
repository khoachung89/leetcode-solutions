from typing import List


class Solution:
    def splitArray(self, nums: List[int]) -> int:
        n = len(nums)
        # sieve of Eratosthenes over the indexes 0..n-1
        is_prime = [False, False] + [True] * max(0, n - 2)
        i = 2
        while i * i < n:
            if is_prime[i]:
                for j in range(i * i, n, i):
                    is_prime[j] = False
            i += 1
        diff = 0  # sum at prime indexes minus sum elsewhere
        for idx in range(n):
            diff += nums[idx] if is_prime[idx] else -nums[idx]
        return abs(diff)
