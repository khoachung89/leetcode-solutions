from collections import deque
from typing import List

MOD = 10**9 + 7


class Solution:
    def baseUnitConversion(self, conversions: List[List[int]]) -> List[int]:
        n = len(conversions) + 1
        adj = [[] for _ in range(n)]
        for s, t, f in conversions:
            adj[s].append((t, f))
        # one unit of type 0 equals ans[i] units of type i
        ans = [0] * n
        ans[0] = 1
        queue = deque([0])
        while queue:
            u = queue.popleft()
            for v, f in adj[u]:
                ans[v] = ans[u] * f % MOD
                queue.append(v)
        return ans
