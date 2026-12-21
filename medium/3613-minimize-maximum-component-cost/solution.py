from typing import List


class Solution:
    def minCost(self, n: int, edges: List[List[int]], k: int) -> int:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        # Kruskal: add the cheapest useful edges until at most k components remain.
        comps = n
        if comps <= k:
            return 0
        for u, v, w in sorted(edges, key=lambda e: e[2]):
            ru, rv = find(u), find(v)
            if ru == rv:
                continue
            parent[ru] = rv
            comps -= 1
            if comps <= k:
                return w
        return 0
