from bisect import bisect_right
from typing import List


class Solution:
    def minMergeCost(self, lists: List[List[int]]) -> int:
        n = len(lists)
        full = (1 << n) - 1
        all_values = sorted(v for lst in lists for v in lst)

        # The merged list of a group of lists depends only on the group (a bitmask),
        # so precompute its length and its median (left middle element).
        size = [0] * (full + 1)
        median = [0] * (full + 1)
        for mask in range(1, full + 1):
            low = (mask & -mask).bit_length() - 1
            size[mask] = size[mask & (mask - 1)] + len(lists[low])
            need = (size[mask] - 1) // 2 + 1  # rank of the median, 1-based
            members = [lists[i] for i in range(n) if mask >> i & 1]
            lo, hi = 0, len(all_values) - 1
            while lo < hi:  # smallest value with at least `need` elements <= it
                mid = (lo + hi) // 2
                v = all_values[mid]
                if sum(bisect_right(lst, v) for lst in members) >= need:
                    hi = mid
                else:
                    lo = mid + 1
            median[mask] = all_values[lo]

        INF = float("inf")
        dp = [INF] * (full + 1)  # dp[mask] = cheapest way to merge that group into one list
        for i in range(n):
            dp[1 << i] = 0
        for mask in range(1, full + 1):
            if mask & (mask - 1) == 0:
                continue
            low = mask & -mask
            best = INF
            sub = (mask - 1) & mask
            while sub:
                if sub & low:  # each split {sub, rest} once: sub holds the lowest list
                    rest = mask ^ sub
                    cost = dp[sub] + dp[rest] + abs(median[sub] - median[rest])
                    if cost < best:
                        best = cost
                sub = (sub - 1) & mask
            dp[mask] = best + size[mask]
        return dp[full]
