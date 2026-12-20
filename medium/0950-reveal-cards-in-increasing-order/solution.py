from collections import deque
from typing import List


class Solution:
    def deckRevealedIncreasing(self, deck: List[int]) -> List[int]:
        n = len(deck)
        # Simulate the reveal process on positions 0..n-1 to learn the order
        # in which positions get revealed; give them the cards in sorted order.
        queue = deque(range(n))
        result = [0] * n
        for card in sorted(deck):
            result[queue.popleft()] = card  # this position is revealed next
            if queue:
                queue.append(queue.popleft())  # the next top goes to the bottom
        return result
