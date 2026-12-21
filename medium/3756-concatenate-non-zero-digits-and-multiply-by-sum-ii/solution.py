from typing import List

MOD = 10**9 + 7


class Solution:
    def sumAndMultiply(self, s: str, queries: List[List[int]]) -> List[int]:
        n = len(s)
        cnt = [0] * (n + 1)   # non-zero digits in s[:i]
        val = [0] * (n + 1)   # those digits concatenated, mod MOD
        dsum = [0] * (n + 1)  # digit sum of s[:i]
        pow10 = [1] * (n + 1)
        for i, c in enumerate(s):
            d = ord(c) - 48
            pow10[i + 1] = pow10[i] * 10 % MOD
            dsum[i + 1] = dsum[i] + d
            if d:
                cnt[i + 1] = cnt[i] + 1
                val[i + 1] = (val[i] * 10 + d) % MOD
            else:
                cnt[i + 1] = cnt[i]
                val[i + 1] = val[i]
        res = []
        for l, r in queries:
            k = cnt[r + 1] - cnt[l]
            x = (val[r + 1] - val[l] * pow10[k]) % MOD
            res.append(x * (dsum[r + 1] - dsum[l]) % MOD)
        return res
