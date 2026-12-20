from typing import List


class Solution:
    def flipgame(self, fronts: List[int], backs: List[int]) -> int:
        # A number printed on both sides of one card is always face up: never good.
        both = {f for f, b in zip(fronts, backs) if f == b}
        best = 0
        for x in fronts + backs:
            if x not in both and (best == 0 or x < best):
                best = x
        return best
