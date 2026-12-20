from typing import List


class Solution:
    def maxSatisfied(self, customers: List[int], grumpy: List[int], minutes: int) -> int:
        # base: customers already happy (owner not grumpy).
        # Slide a window of length `minutes` and track the extra customers it
        # would win back (grumpy minutes inside the window).
        base = 0
        extra = 0
        best_extra = 0
        for i, c in enumerate(customers):
            if grumpy[i]:
                extra += c
            else:
                base += c
            if i >= minutes and grumpy[i - minutes]:
                extra -= customers[i - minutes]  # minute i - minutes leaves the window
            best_extra = max(best_extra, extra)
        return base + best_extra
