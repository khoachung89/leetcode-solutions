from typing import List


class Solution:
    def minimumCardPickup(self, cards: List[int]) -> int:
        last = {}  # card value -> latest index seen
        best = len(cards) + 1
        for i, v in enumerate(cards):
            if v in last:
                best = min(best, i - last[v] + 1)
            last[v] = i
        return best if best <= len(cards) else -1
