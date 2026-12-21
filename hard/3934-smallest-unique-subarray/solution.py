from typing import List

MOD1, MOD2 = 1_000_000_007, 998_244_353
BASE1, BASE2 = 100_003, 100_019


class Solution:
    def smallestUniqueSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        h1 = [0] * (n + 1)
        h2 = [0] * (n + 1)
        p1 = [1] * (n + 1)
        p2 = [1] * (n + 1)
        for i, x in enumerate(nums):
            h1[i + 1] = (h1[i] * BASE1 + x) % MOD1
            h2[i + 1] = (h2[i] * BASE2 + x) % MOD2
            p1[i + 1] = p1[i] * BASE1 % MOD1
            p2[i + 1] = p2[i] * BASE2 % MOD2

        def has_unique(length: int) -> bool:
            counts = {}
            q1, q2 = p1[length], p2[length]
            for i in range(n - length + 1):
                a = (h1[i + length] - h1[i] * q1) % MOD1
                b = (h2[i + length] - h2[i] * q2) % MOD2
                key = a * MOD2 + b
                counts[key] = counts.get(key, 0) + 1
            return any(v == 1 for v in counts.values())

        # a unique window stays unique when extended, so the answer is monotone
        lo, hi = 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if has_unique(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
