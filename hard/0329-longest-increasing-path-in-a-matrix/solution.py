from typing import List


class Solution:
    def longestIncreasingPath(self, matrix: List[List[int]]) -> int:
        m, n = len(matrix), len(matrix[0])
        dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
        # indeg[r][c] = number of strictly smaller neighbours (edges go small -> large).
        indeg = [[0] * n for _ in range(m)]
        for r in range(m):
            for c in range(n):
                for dr, dc in dirs:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] < matrix[r][c]:
                        indeg[r][c] += 1
        layer = [(r, c) for r in range(m) for c in range(n) if indeg[r][c] == 0]
        length = 0
        while layer:  # peel the DAG one layer at a time (Kahn's algorithm)
            length += 1
            nxt = []
            for r, c in layer:
                for dr, dc in dirs:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] > matrix[r][c]:
                        indeg[nr][nc] -= 1
                        if indeg[nr][nc] == 0:
                            nxt.append((nr, nc))
            layer = nxt
        return length
