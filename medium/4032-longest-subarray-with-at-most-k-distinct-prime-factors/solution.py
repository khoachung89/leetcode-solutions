from typing import List


class Solution:
    def longestSubarray(self, nums: List[int], k: int) -> int:
        limit = max(nums)
        spf = list(range(limit + 1))  # smallest prime factor sieve
        i = 2
        while i * i <= limit:
            if spf[i] == i:
                for j in range(i * i, limit + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1

        def primes(x: int) -> List[int]:
            out = []
            while x > 1:
                p = spf[x]
                out.append(p)
                while x % p == 0:
                    x //= p
            return out

        factors = [primes(x) for x in nums]
        count = {}  # prime -> how many window elements have it
        best = left = 0
        for right, fs in enumerate(factors):
            for p in fs:
                count[p] = count.get(p, 0) + 1
            while len(count) > k:
                for p in factors[left]:
                    count[p] -= 1
                    if count[p] == 0:
                        del count[p]
                left += 1
            best = max(best, right - left + 1)
        return best
