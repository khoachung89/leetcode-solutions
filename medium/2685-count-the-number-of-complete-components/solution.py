from typing import List


class Solution:
    def countCompleteComponents(self, n: int, edges: List[List[int]]) -> int:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b in edges:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        vertices = [0] * n
        edge_count = [0] * n
        for v in range(n):
            vertices[find(v)] += 1
        for a, _ in edges:
            edge_count[find(a)] += 1

        # A component with v vertices is complete when it has v * (v - 1) / 2 edges.
        return sum(
            1
            for r in range(n)
            if vertices[r] > 0 and edge_count[r] == vertices[r] * (vertices[r] - 1) // 2
        )
