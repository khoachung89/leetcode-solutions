from typing import List

MOD = 10**9 + 7


class Solution:
    def magicalSum(self, m: int, k: int, nums: List[int]) -> int:
        fact = [1] * (m + 1)
        for i in range(1, m + 1):
            fact[i] = fact[i - 1] * i % MOD
        inv_fact = [pow(f, MOD - 2, MOD) for f in fact]
        # state (used, carry, bits) -> sum of prod(nums[i]^c_i / c_i!)
        dp = {(0, 0, 0): 1}
        for x in nums:
            powers = [1] * (m + 1)
            for c in range(1, m + 1):
                powers[c] = powers[c - 1] * x % MOD
            weight = [powers[c] * inv_fact[c] % MOD for c in range(m + 1)]
            ndp = {}
            for (used, carry, bits), val in dp.items():
                for c in range(m - used + 1):
                    total = carry + c
                    nb = bits + (total & 1)
                    if nb > k:
                        continue
                    key = (used + c, total >> 1, nb)
                    ndp[key] = (ndp.get(key, 0) + val * weight[c]) % MOD
            dp = ndp
        ans = 0
        for (used, carry, bits), val in dp.items():
            if used == m and bits + bin(carry).count("1") == k:
                ans = (ans + val) % MOD
        return ans * fact[m] % MOD
