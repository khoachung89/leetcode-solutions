from bisect import bisect_left
from typing import List


class Solution:
    def totalScore(self, hp: int, damage: List[int], requirement: List[int]) -> int:
        n = len(damage)
        pre = [0] * (n + 1)
        for i, d in enumerate(damage):
            pre[i + 1] = pre[i] + d
        total = 0
        for j in range(n):
            # start i scores at room j when hp - (pre[j+1] - pre[i]) >= requirement[j]
            need = pre[j + 1] + requirement[j] - hp
            total += (j + 1) - bisect_left(pre, need, 0, j + 1)
        return total
