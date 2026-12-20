from typing import List


class Solution:
    def numberOfGoodSubsets(self, nums: List[int]) -> int:
        MOD = 10**9 + 7
        primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
        cnt = [0] * 31
        for x in nums:
            cnt[x] += 1

        # dp[mask] = ways to pick distinct values (> 1) whose product uses exactly the primes in mask
        dp = [0] * (1 << 10)
        dp[0] = 1
        for x in range(2, 31):
            if cnt[x] == 0:
                continue
            mask, v, ok = 0, x, True
            for i, p in enumerate(primes):
                if v % p == 0:
                    v //= p
                    if v % p == 0:  # x has a squared prime factor
                        ok = False
                        break
                    mask |= 1 << i
            if not ok:
                continue
            # go downwards so each value is used at most once
            for s in range((1 << 10) - 1, -1, -1):
                if s & mask == 0 and dp[s]:
                    dp[s | mask] = (dp[s | mask] + dp[s] * cnt[x]) % MOD

        total = sum(dp[1:]) % MOD
        # every subset of the 1s can be added to a good subset
        return total * pow(2, cnt[1], MOD) % MOD
