from typing import List


class Solution:
    def minimumMoves(self, grid: List[List[int]]) -> int:
        empty = []  # cells that need a stone
        extra = []  # one entry per surplus stone
        for r in range(3):
            for c in range(3):
                if grid[r][c] == 0:
                    empty.append((r, c))
                else:
                    extra.extend([(r, c)] * (grid[r][c] - 1))
        m = len(empty)
        best = [float("inf")]
        used = [False] * m

        def dfs(i: int, cost: int) -> None:
            # assign the i-th surplus stone to some still-empty cell
            if cost >= best[0]:
                return
            if i == m:
                best[0] = cost
                return
            r, c = extra[i]
            for j in range(m):
                if not used[j]:
                    used[j] = True
                    er, ec = empty[j]
                    dfs(i + 1, cost + abs(r - er) + abs(c - ec))
                    used[j] = False

        dfs(0, 0)
        return int(best[0])
