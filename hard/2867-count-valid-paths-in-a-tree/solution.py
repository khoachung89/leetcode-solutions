from typing import List


class Solution:
    def countPaths(self, n: int, edges: List[List[int]]) -> int:
        # Sieve of Eratosthenes over the labels 1..n.
        is_prime = [False, False] + [True] * (n - 1)
        for p in range(2, int(n ** 0.5) + 1):
            if is_prime[p]:
                for q in range(p * p, n + 1, p):
                    is_prime[q] = False

        # Union-find over non-prime nodes joined by non-prime edges.
        parent = list(range(n + 1))
        size = [1] * (n + 1)

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        adj = [[] for _ in range(n + 1)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
            if not is_prime[u] and not is_prime[v]:
                a, b = find(u), find(v)
                if a != b:
                    if size[a] < size[b]:
                        a, b = b, a
                    parent[b] = a
                    size[a] += size[b]

        total = 0
        for p in range(2, n + 1):
            if not is_prime[p]:
                continue
            seen = 0  # non-prime nodes in the branches of p handled so far
            for v in adj[p]:
                if is_prime[v]:
                    continue
                s = size[find(v)]
                # Paths from this branch to p itself or to an earlier branch through p.
                total += s * (seen + 1)
                seen += s
        return total
