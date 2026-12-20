from typing import List


class Solution:
    def orangesRotting(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        grid = [row[:] for row in grid]  # work on a copy
        frontier = []
        fresh = 0
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 2:
                    frontier.append((r, c))
                elif grid[r][c] == 1:
                    fresh += 1
        minutes = 0
        # Multi-source BFS: every rotten orange spreads at the same time, one ring per minute.
        while frontier and fresh:
            next_frontier = []
            for r, c in frontier:
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                        grid[nr][nc] = 2
                        fresh -= 1
                        next_frontier.append((nr, nc))
            frontier = next_frontier
            minutes += 1
        return minutes if fresh == 0 else -1
