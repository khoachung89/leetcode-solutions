from math import gcd
from typing import List


class Solution:
    def maxScore(self, nums: List[int], maxVal: int) -> int:
        n = len(nums)
        M = max(maxVal, max(nums))
        freq = [0] * (M + 1)
        for x in nums:
            freq[x] += 1
        # cnt[d] = how many elements are divisible by d
        cnt = [0] * (M + 1)
        for d in range(1, M + 1):
            for v in range(d, M + 1, d):
                cnt[d] += freq[v]
        # Moebius function by a linear sieve
        mu = [0] * (M + 1)
        mu[1] = 1
        is_comp = [False] * (M + 1)
        primes = []
        for i in range(2, M + 1):
            if not is_comp[i]:
                primes.append(i)
                mu[i] = -1
            for p in primes:
                if i * p > M:
                    break
                is_comp[i * p] = True
                if i % p == 0:
                    mu[i * p] = 0
                    break
                mu[i * p] = -mu[i]
        # coprime[v] = number of elements coprime with v
        coprime = [0] * (M + 1)
        for d in range(1, M + 1):
            if mu[d] == 0 or cnt[d] == 0:
                continue
            add = mu[d] * cnt[d]
            for v in range(d, M + 1, d):
                coprime[v] += add
        best = float("-inf")
        # keep nums[i] unchanged and pick it
        for x in set(nums):
            bad = n - coprime[x] - (1 if x > 1 else 0)  # the chosen element itself
            best = max(best, x - bad)
        # change some element to v <= maxVal and pick it
        for v in range(1, maxVal + 1):
            bad = n - coprime[v]
            best = max(best, v - max(bad, 1))
        return best
