from typing import List


class Solution:
    def dividePlayers(self, skill: List[int]) -> int:
        s = sorted(skill)
        n = len(s)
        target = s[0] + s[-1]
        chemistry = 0
        for i in range(n // 2):
            a, b = s[i], s[n - 1 - i]
            if a + b != target:
                return -1
            chemistry += a * b
        return chemistry
