from typing import List


class Solution:
    def stoneGameVI(self, aliceValues: List[int], bobValues: List[int]) -> int:
        # Taking a stone gains its own value and denies the opponent theirs,
        # so both players grab stones in order of a + b, largest first.
        order = sorted(range(len(aliceValues)), key=lambda i: aliceValues[i] + bobValues[i], reverse=True)
        diff = 0  # Alice's score minus Bob's
        for turn, i in enumerate(order):
            if turn % 2 == 0:
                diff += aliceValues[i]
            else:
                diff -= bobValues[i]
        return (diff > 0) - (diff < 0)
