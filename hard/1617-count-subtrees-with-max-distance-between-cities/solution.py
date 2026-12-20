from typing import List


class Solution:
    def countSubgraphsForEachDiameter(self, n: int, edges: List[List[int]]) -> List[int]:
        INF = n  # longer than any path in a tree of n nodes
        dist = [[0 if i == j else INF for j in range(n)] for i in range(n)]
        for u, v in edges:
            dist[u - 1][v - 1] = dist[v - 1][u - 1] = 1
        # Floyd-Warshall: n <= 15, so all-pairs distances are cheap.
        for k in range(n):
            for i in range(n):
                for j in range(n):
                    if dist[i][k] + dist[k][j] < dist[i][j]:
                        dist[i][j] = dist[i][k] + dist[k][j]

        ans = [0] * (n - 1)
        for mask in range(1, 1 << n):
            nodes = [i for i in range(n) if mask >> i & 1]
            if len(nodes) < 2:
                continue
            # Inside a tree, k nodes with k - 1 edges among them are always connected.
            inner = sum(1 for u, v in edges if mask >> (u - 1) & 1 and mask >> (v - 1) & 1)
            if inner != len(nodes) - 1:
                continue
            # Paths in a tree are unique, so tree distance = distance inside the subtree.
            diameter = max(dist[a][b] for a in nodes for b in nodes)
            ans[diameter - 1] += 1
        return ans
