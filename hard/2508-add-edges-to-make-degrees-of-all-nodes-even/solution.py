from typing import List


class Solution:
    def isPossible(self, n: int, edges: List[List[int]]) -> bool:
        adj = [set() for _ in range(n + 1)]
        for a, b in edges:
            adj[a].add(b)
            adj[b].add(a)
        odd = [v for v in range(1, n + 1) if len(adj[v]) % 2 == 1]

        def free(a: int, b: int) -> bool:
            return b not in adj[a]

        if not odd:
            return True
        if len(odd) == 2:
            a, b = odd
            if free(a, b):
                return True
            # route through a third node joined to neither a nor b
            return any(c != a and c != b and free(a, c) and free(b, c) for c in range(1, n + 1))
        if len(odd) == 4:
            a, b, c, d = odd
            return (free(a, b) and free(c, d)) or (free(a, c) and free(b, d)) or (free(a, d) and free(b, c))
        return False
