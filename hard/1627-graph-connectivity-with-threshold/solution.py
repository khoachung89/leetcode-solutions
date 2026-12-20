from typing import List


class Solution:
    def areConnected(self, n: int, threshold: int, queries: List[List[int]]) -> List[bool]:
        parent = list(range(n + 1))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        # every pair sharing a divisor z > threshold is linked through z itself,
        # so it is enough to join each such z with all of its multiples
        for z in range(threshold + 1, n + 1):
            rz = find(z)
            for m in range(2 * z, n + 1, z):
                rm = find(m)
                if rm != rz:
                    parent[rm] = rz
        return [find(a) == find(b) for a, b in queries]
