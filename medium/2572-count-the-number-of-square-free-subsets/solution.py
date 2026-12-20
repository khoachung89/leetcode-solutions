from typing import List

MOD = 10**9 + 7
PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]


def _mask(x: int) -> int:
    """Bitmask of x's prime factors, or -1 if x has a squared prime factor."""
    m = 0
    for b, p in enumerate(PRIMES):
        if x % (p * p) == 0:
            return -1
        if x % p == 0:
            m |= 1 << b
    return m


class Solution:
    def squareFreeSubsets(self, nums: List[int]) -> int:
        count = [0] * 31
        for x in nums:
            count[x] += 1
        dp = [0] * (1 << len(PRIMES))
        dp[0] = 1  # empty choice among the values 2..30
        for x in range(2, 31):
            if count[x] == 0:
                continue
            m = _mask(x)
            if m < 0:
                continue
            # at most one copy of x can be taken; go downwards so each x is used once
            for s in range(len(dp) - 1, -1, -1):
                if s & m == m and dp[s ^ m]:
                    dp[s] = (dp[s] + dp[s ^ m] * count[x]) % MOD
        total = sum(dp) % MOD
        # every subset of the ones can be added freely
        total = total * pow(2, count[1], MOD) % MOD
        return (total - 1) % MOD  # drop the empty subset
