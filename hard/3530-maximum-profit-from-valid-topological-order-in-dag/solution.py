from typing import List


class Solution:
    def maxProfit(self, n: int, edges: List[List[int]], score: List[int]) -> int:
        need = [0] * n  # need[v]: bitmask of nodes that must come before v
        for u, v in edges:
            need[v] |= 1 << u
        full = (1 << n) - 1
        # dp[mask]: best profit when the nodes in mask fill positions 1..popcount(mask)
        dp = [-1] * (1 << n)
        dp[0] = 0
        for mask in range(full):
            cur = dp[mask]
            if cur < 0:
                continue
            position = bin(mask).count("1") + 1
            for v in range(n):
                bit = 1 << v
                if not mask & bit and need[v] & mask == need[v]:
                    cand = cur + score[v] * position
                    if cand > dp[mask | bit]:
                        dp[mask | bit] = cand
        return dp[full]
