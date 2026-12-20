from typing import List


class Solution:
    def ways(self, pizza: List[str], k: int) -> int:
        MOD = 10**9 + 7
        rows, cols = len(pizza), len(pizza[0])
        # apples[r][c]: apples in the piece that keeps rows r.. and columns c..
        apples = [[0] * (cols + 1) for _ in range(rows + 1)]
        for r in range(rows - 1, -1, -1):
            for c in range(cols - 1, -1, -1):
                apples[r][c] = (
                    (pizza[r][c] == "A") + apples[r + 1][c] + apples[r][c + 1] - apples[r + 1][c + 1]
                )
        # dp[r][c]: ways to cut the piece (r, c) into the current number of pieces.
        dp = [[1 if apples[r][c] > 0 else 0 for c in range(cols + 1)] for r in range(rows + 1)]
        for _ in range(2, k + 1):
            nxt = [[0] * (cols + 1) for _ in range(rows + 1)]
            for r in range(rows):
                for c in range(cols):
                    total = 0
                    # Horizontal cut: give away rows r..nr-1, which must hold an apple.
                    for nr in range(r + 1, rows):
                        if apples[r][c] - apples[nr][c] > 0:
                            total += dp[nr][c]
                    # Vertical cut: give away columns c..nc-1.
                    for nc in range(c + 1, cols):
                        if apples[r][c] - apples[r][nc] > 0:
                            total += dp[r][nc]
                    nxt[r][c] = total % MOD
            dp = nxt
        return dp[0][0]
