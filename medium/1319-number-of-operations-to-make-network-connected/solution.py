from typing import List


class Solution:
    def makeConnected(self, n: int, connections: List[List[int]]) -> int:
        # A connected network of n computers needs at least n - 1 cables.
        if len(connections) < n - 1:
            return -1
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        components = n
        for u, v in connections:
            ru, rv = find(u), find(v)
            if ru != rv:
                parent[ru] = rv
                components -= 1
        # Each move joins two components; spare cables are guaranteed by the check above.
        return components - 1
