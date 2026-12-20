from typing import List


class Solution:
    def maxCoins(self, piles: List[int]) -> int:
        piles = sorted(piles)
        rounds = len(piles) // 3
        # The smallest third go to Bob. From the rest (ascending), every
        # second pile starting at index `rounds` is ours.
        return sum(piles[i] for i in range(rounds, len(piles), 2))
