from typing import List


class Solution:
    def differenceOfDistinctValues(self, grid: List[List[int]]) -> List[List[int]]:
        m, n = len(grid), len(grid[0])
        answer = [[0] * n for _ in range(m)]
        # every diagonal starts on the top row or the left column
        starts = [(0, c) for c in range(n)] + [(r, 0) for r in range(1, m)]
        for r0, c0 in starts:
            cells = []
            r, c = r0, c0
            while r < m and c < n:
                cells.append((r, c))
                r += 1
                c += 1
            seen = set()
            for r, c in cells:  # distinct values strictly above-left
                answer[r][c] = len(seen)
                seen.add(grid[r][c])
            seen.clear()
            for r, c in reversed(cells):  # distinct values strictly below-right
                answer[r][c] = abs(answer[r][c] - len(seen))
                seen.add(grid[r][c])
        return answer
