from collections import deque
from typing import List


class Solution:
    def minMaxWeight(self, n: int, edges: List[List[int]], threshold: int) -> int:
        # Reverse every edge: node 0 must reach every node in the reversed graph.
        rev = [[] for _ in range(n)]
        for a, b, w in edges:
            rev[b].append((a, w))

        def reaches_all(limit: int) -> bool:
            seen = [False] * n
            seen[0] = True
            count = 1
            queue = deque([0])
            while queue:
                u = queue.popleft()
                for v, w in rev[u]:
                    if w <= limit and not seen[v]:
                        seen[v] = True
                        count += 1
                        queue.append(v)
            return count == n

        weights = sorted({w for _, _, w in edges})
        lo, hi, ans = 0, len(weights) - 1, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if reaches_all(weights[mid]):
                ans = weights[mid]
                hi = mid - 1
            else:
                lo = mid + 1
        return ans
