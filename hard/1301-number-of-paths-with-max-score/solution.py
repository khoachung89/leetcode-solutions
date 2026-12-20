from typing import List


class Solution:
    def pathsWithMaxScore(self, board: List[str]) -> List[int]:
        MOD = 10**9 + 7
        n = len(board)
        # best[i][j]: max score collected from (i, j) to 'S'; ways[i][j]: number of
        # paths reaching that score (0 means 'S' cannot be reached from here).
        best = [[0] * (n + 1) for _ in range(n + 1)]
        ways = [[0] * (n + 1) for _ in range(n + 1)]
        ways[n - 1][n - 1] = 1
        for i in range(n - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                ch = board[i][j]
                if ch == "X" or ch == "S":
                    continue
                top, cnt = -1, 0
                # The path walks up/left/up-left from 'S', so (i, j) is fed by
                # its down, right and down-right neighbours.
                for a, b in ((i + 1, j), (i, j + 1), (i + 1, j + 1)):
                    if ways[a][b] == 0:
                        continue
                    if best[a][b] > top:
                        top, cnt = best[a][b], ways[a][b]
                    elif best[a][b] == top:
                        cnt = (cnt + ways[a][b]) % MOD
                if cnt:
                    best[i][j] = top + (0 if ch == "E" else int(ch))
                    ways[i][j] = cnt
        return [best[0][0], ways[0][0]] if ways[0][0] else [0, 0]
