from typing import List


class Solution:
    def winningPlayerCount(self, n: int, pick: List[List[int]]) -> int:
        counts = [[0] * 11 for _ in range(n)]  # counts[player][color]
        for player, color in pick:
            counts[player][color] += 1
        return sum(1 for i in range(n) if max(counts[i]) > i)
