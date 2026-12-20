from typing import List


class Solution:
    def maxStarSum(self, vals: List[int], edges: List[List[int]], k: int) -> int:
        n = len(vals)
        gains = [[] for _ in range(n)]  # positive neighbour values only
        for a, b in edges:
            if vals[b] > 0:
                gains[a].append(vals[b])
            if vals[a] > 0:
                gains[b].append(vals[a])
        best = max(vals)
        for c in range(n):
            g = sorted(gains[c], reverse=True)
            best = max(best, vals[c] + sum(g[:k]))
        return best
