from math import gcd
from typing import List


class Solution:
    def minimumIncrements(self, nums: List[int], target: List[int]) -> int:
        m = len(target)
        full = (1 << m) - 1
        cap = 10**9  # an lcm above this costs more than the trivial answer, treat it as impossible
        lcm = [1] * (full + 1)
        for mask in range(1, full + 1):
            low = (mask & -mask).bit_length() - 1
            prev = lcm[mask & (mask - 1)]
            if prev > cap:
                lcm[mask] = prev
            else:
                t = target[low]
                lcm[mask] = prev // gcd(prev, t) * t
        INF = float("inf")
        dp = [INF] * (full + 1)  # dp[mask]: min cost so that the targets in mask are covered
        dp[0] = 0
        for x in nums:
            cost = [0] * (full + 1)
            for mask in range(1, full + 1):
                l = lcm[mask]
                cost[mask] = INF if l > cap else (l - x % l) % l
            new = dp[:]
            for mask in range(1, full + 1):
                sub = mask
                while sub:
                    v = dp[mask ^ sub] + cost[sub]
                    if v < new[mask]:
                        new[mask] = v
                    sub = (sub - 1) & mask
            dp = new
        return dp[full]
