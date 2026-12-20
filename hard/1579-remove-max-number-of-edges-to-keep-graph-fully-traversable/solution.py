from typing import List


class Solution:
    def maxNumEdgesToRemove(self, n: int, edges: List[List[int]]) -> int:
        def make():
            return list(range(n + 1)), [n]  # parent array, component count

        def find(parent, x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        def union(dsu, a, b):
            parent, comps = dsu
            ra, rb = find(parent, a), find(parent, b)
            if ra == rb:
                return False
            parent[ra] = rb
            comps[0] -= 1
            return True

        alice, bob = make(), make()
        used = 0
        # Shared edges first: one of them can replace two private edges.
        for t, u, v in edges:
            if t == 3:
                a = union(alice, u, v)
                b = union(bob, u, v)
                if a or b:
                    used += 1
        for t, u, v in edges:
            if t == 1 and union(alice, u, v):
                used += 1
            elif t == 2 and union(bob, u, v):
                used += 1
        if alice[1][0] != 1 or bob[1][0] != 1:
            return -1
        return len(edges) - used
