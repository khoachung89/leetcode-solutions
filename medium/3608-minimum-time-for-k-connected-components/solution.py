from typing import List


class Solution:
    def minTime(self, n: int, edges: List[List[int]], k: int) -> int:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        # Add edges back from the latest removal time down. The first edge whose
        # merge would leave fewer than k components must be removed, so the answer
        # is its time.
        comps = n
        for u, v, t in sorted(edges, key=lambda e: -e[2]):
            ru, rv = find(u), find(v)
            if ru == rv:
                continue
            if comps - 1 < k:
                return t
            parent[ru] = rv
            comps -= 1
        return 0
