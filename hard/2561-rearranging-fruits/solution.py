from collections import Counter
from typing import List


class Solution:
    def minCost(self, basket1: List[int], basket2: List[int]) -> int:
        diff = Counter(basket1)
        diff.subtract(Counter(basket2))  # diff[v] = count in basket1 - count in basket2
        moves = []  # fruits that must change basket, from either side
        for v, d in diff.items():
            if d % 2:
                return -1  # an odd total of v can never be split evenly
            moves.extend([v] * (abs(d) // 2))
        moves.sort()
        cheapest = min(min(basket1), min(basket2))
        # Each swap pairs a cheap mover with an expensive one; pay the cheap one,
        # or route through the global minimum fruit with two swaps (2 * cheapest).
        return sum(min(x, 2 * cheapest) for x in moves[: len(moves) // 2])
