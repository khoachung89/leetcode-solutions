from typing import List


class Solution:
    def findPermutation(self, nums: List[int]) -> List[int]:
        n = len(nums)
        full = (1 << n) - 1
        INF = float("inf")
        # cost[mask][last]: cheapest way to finish the cycle when the values in
        # mask are placed (0 always first) and `last` is the most recent one.
        cost = [[INF] * n for _ in range(1 << n)]
        for last in range(n):
            cost[full][last] = abs(last - nums[0])
        for mask in range(full - 1, 0, -1):
            if not mask & 1:
                continue
            for last in range(n):
                if not mask >> last & 1:
                    continue
                best = INF
                for nxt in range(n):
                    if not mask >> nxt & 1:
                        c = abs(last - nums[nxt]) + cost[mask | 1 << nxt][nxt]
                        if c < best:
                            best = c
                cost[mask][last] = best

        perm, mask, last = [0], 1, 0
        while mask != full:
            for nxt in range(n):  # smallest value that keeps the optimum
                if not mask >> nxt & 1 and abs(last - nums[nxt]) + cost[mask | 1 << nxt][nxt] == cost[mask][last]:
                    perm.append(nxt)
                    mask |= 1 << nxt
                    last = nxt
                    break
        return perm
