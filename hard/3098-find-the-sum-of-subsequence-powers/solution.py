from typing import List

MOD = 10**9 + 7


class Solution:
    def sumOfPowers(self, nums: List[int], k: int) -> int:
        a = sorted(nums)
        n = len(a)

        def at_least(d: int) -> int:
            """Number of k-subsequences whose neighbouring gaps (in sorted order) are all >= d."""
            # pre[j][p] = number of valid j-element chains ending at an index < p
            pre = [[0] * (n + 1) for _ in range(k + 1)]
            total = 0
            ptr = 0  # indexes < ptr satisfy a[i] - a[q] >= d
            for i in range(n):
                while ptr < i and a[i] - a[ptr] >= d:
                    ptr += 1
                for j in range(1, k + 1):
                    ways = 1 if j == 1 else pre[j - 1][ptr]
                    pre[j][i + 1] = (pre[j][i] + ways) % MOD
                    if j == k:
                        total = (total + ways) % MOD
            return total

        diffs = sorted({a[j] - a[i] for i in range(n) for j in range(i + 1, n)})
        ans = 0
        nxt = 0  # at_least of the next larger gap
        for d in reversed(diffs):
            cur = at_least(d)
            # subsequences whose minimum gap is exactly d
            ans = (ans + d % MOD * ((cur - nxt) % MOD)) % MOD
            nxt = cur
        return ans
