from typing import List

MOD = 10**9 + 7


class Solution:
    def maximumProduct(self, nums: List[int], k: int) -> int:
        a = sorted(nums)
        n = len(a)
        # Find the longest prefix a[0..m-1] that k increments can lift to a[m-1]:
        # those are the values the greedy "always bump the minimum" will touch.
        m = 1
        prefix = a[0]
        while m < n and a[m] * (m + 1) - (prefix + a[m]) <= k:
            prefix += a[m]
            m += 1
        # Spread prefix + k as evenly as possible over the first m values.
        total = prefix + k
        base, extra = divmod(total, m)
        result = pow(base, m - extra, MOD) * pow(base + 1, extra, MOD) % MOD
        for i in range(m, n):
            result = result * a[i] % MOD
        return result
