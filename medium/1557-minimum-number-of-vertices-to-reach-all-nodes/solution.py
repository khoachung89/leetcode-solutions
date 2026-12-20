from typing import List


class Solution:
    def findSmallestSetOfVertices(self, n: int, edges: List[List[int]]) -> List[int]:
        has_incoming = [False] * n
        for _, to in edges:
            has_incoming[to] = True
        # A node nobody points to can only be reached by starting there.
        return [v for v in range(n) if not has_incoming[v]]
