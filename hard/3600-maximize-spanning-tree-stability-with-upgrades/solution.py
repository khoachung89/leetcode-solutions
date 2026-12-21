from typing import List


class Solution:
    def maxStability(self, n: int, edges: List[List[int]], k: int) -> int:
        def find(parent: List[int], x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        # mandatory edges must not close a cycle
        parent = list(range(n))
        must_min = float("inf")
        for u, v, s, must in edges:
            if must:
                a, b = find(parent, u), find(parent, v)
                if a == b:
                    return -1
                parent[a] = b
                must_min = min(must_min, s)

        def feasible(x: int) -> bool:
            # can every edge of some spanning tree reach strength x?
            if must_min < x:
                return False
            par = list(range(n))
            comps = n
            for u, v, s, must in edges:
                if must:
                    a, b = find(par, u), find(par, v)
                    par[a] = b
                    comps -= 1
            for u, v, s, must in edges:
                if not must and s >= x:
                    a, b = find(par, u), find(par, v)
                    if a != b:
                        par[a] = b
                        comps -= 1
            used = 0
            for u, v, s, must in edges:
                if not must and s < x <= 2 * s:
                    a, b = find(par, u), find(par, v)
                    if a != b:
                        par[a] = b
                        comps -= 1
                        used += 1
            return comps == 1 and used <= k

        if not feasible(1):
            return -1
        lo, hi = 1, 2 * max(s for _, _, s, _ in edges)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if feasible(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
