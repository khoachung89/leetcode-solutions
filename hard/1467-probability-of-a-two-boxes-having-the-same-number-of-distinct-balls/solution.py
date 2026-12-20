from math import comb
from typing import List


class Solution:
    def getProbability(self, balls: List[int]) -> float:
        k = len(balls)
        total = sum(balls)
        half = total // 2
        # dp[c][d + k]: number of ways (balls are distinguishable) to give box 1 exactly c balls
        # so far, with (distinct colours in box 1) - (distinct colours in box 2) == d.
        dp = [[0] * (2 * k + 1) for _ in range(half + 1)]
        dp[0][k] = 1
        for b in balls:
            nxt = [[0] * (2 * k + 1) for _ in range(half + 1)]
            for c in range(half + 1):
                for d in range(2 * k + 1):
                    ways = dp[c][d]
                    if ways == 0:
                        continue
                    for x in range(b + 1):
                        if c + x > half:
                            break
                        delta = (1 if x > 0 else 0) - (1 if x < b else 0)
                        nxt[c + x][d + delta] += ways * comb(b, x)
            dp = nxt
        return dp[half][k] / comb(total, half)
