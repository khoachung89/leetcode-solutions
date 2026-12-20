from typing import List


class Solution:
    def highestRankedKItems(self, grid: List[List[int]], pricing: List[int],
                            start: List[int], k: int) -> List[List[int]]:
        rows, cols = len(grid), len(grid[0])
        low, high = pricing
        sr, sc = start
        seen = [[False] * cols for _ in range(rows)]
        seen[sr][sc] = True
        level = [(sr, sc)]
        result = []
        # BFS one distance at a time: the whole level ties on distance, so it
        # only has to be sorted by (price, row, column).
        while level and len(result) < k:
            items = sorted((grid[r][c], r, c) for r, c in level
                           if grid[r][c] != 1 and low <= grid[r][c] <= high)
            for _, r, c in items:
                if len(result) == k:
                    break
                result.append([r, c])
            nxt = []
            for r, c in level:
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and not seen[nr][nc] and grid[nr][nc] != 0:
                        seen[nr][nc] = True
                        nxt.append((nr, nc))
            level = nxt
        return result
