from typing import List


class Solution:
    def findMinHeightTrees(self, n: int, edges: List[List[int]]) -> List[int]:
        if n <= 2:
            return list(range(n))
        adj = [[] for _ in range(n)]
        degree = [0] * n
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)
            degree[a] += 1
            degree[b] += 1

        # Peel the tree layer by layer from its leaves; the last 1 or 2 nodes are the centres.
        leaves = [v for v in range(n) if degree[v] == 1]
        remaining = n
        while remaining > 2:
            remaining -= len(leaves)
            next_leaves = []
            for leaf in leaves:
                for nb in adj[leaf]:
                    degree[nb] -= 1
                    if degree[nb] == 1:
                        next_leaves.append(nb)
            leaves = next_leaves
        return leaves
