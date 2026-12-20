from typing import List


class Solution:
    def stoneGame(self, piles: List[int]) -> bool:
        # diff[i] (for the current length L) = best score lead the player to move can get
        # on piles[i .. i+L-1]. Taking an end gives that pile minus the opponent's best lead.
        diff = piles[:]
        n = len(piles)
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                diff[i] = max(piles[i] - diff[i + 1], piles[j] - diff[i])
        return diff[0] > 0
