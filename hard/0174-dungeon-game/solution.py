from typing import List


class Solution:
    def calculateMinimumHP(self, dungeon: List[List[int]]) -> int:
        # need[j] = least health needed when stepping onto cell (i, j) of the
        # current row, filled from the bottom-right corner backwards.
        m, n = len(dungeon), len(dungeon[0])
        INF = float("inf")
        need = [INF] * (n + 1)
        need[n - 1] = 1  # virtual cell right of / below the princess: arrive with 1 HP
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                best_next = min(need[j], need[j + 1])  # below or right
                need[j] = max(1, best_next - dungeon[i][j])
            need[n] = INF  # keep the sentinel only for the last row
        return need[0]
