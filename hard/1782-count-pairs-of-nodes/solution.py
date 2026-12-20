from collections import Counter
from typing import List


class Solution:
    def countPairs(self, n: int, edges: List[List[int]], queries: List[int]) -> List[int]:
        deg = [0] * (n + 1)
        shared = Counter()  # (min, max) -> number of parallel edges
        for u, v in edges:
            deg[u] += 1
            deg[v] += 1
            shared[(min(u, v), max(u, v))] += 1
        sorted_deg = sorted(deg[1:])

        ans = []
        for q in queries:
            # Pairs whose degree sum exceeds q (two pointers on sorted degrees).
            total = 0
            lo, hi = 0, n - 1
            while lo < hi:
                if sorted_deg[lo] + sorted_deg[hi] > q:
                    total += hi - lo  # every lo' in [lo, hi) pairs with hi
                    hi -= 1
                else:
                    lo += 1
            # Connected pairs counted their shared edges twice: fix those that drop to <= q.
            for (u, v), c in shared.items():
                s = deg[u] + deg[v]
                if s > q and s - c <= q:
                    total -= 1
            ans.append(total)
        return ans
