from typing import List


class Solution:
    def findRedundantDirectedConnection(self, edges: List[List[int]]) -> List[int]:
        n = len(edges)
        parent_of = [0] * (n + 1)
        first = second = None  # the two edges into a node with two parents, if any
        for u, v in edges:
            if parent_of[v]:
                first, second = [parent_of[v], v], [u, v]
            else:
                parent_of[v] = u

        root = list(range(n + 1))  # union-find over the edges, skipping `second`

        def find(x: int) -> int:
            while root[x] != x:
                root[x] = root[root[x]]  # path halving
                x = root[x]
            return x

        for u, v in edges:
            if second is not None and [u, v] == second:
                continue
            ru, rv = find(u), find(v)
            if ru == rv:  # this edge closes a cycle
                return first if first is not None else [u, v]
            root[rv] = ru
        return second  # no cycle without `second`, so `second` is the extra edge
