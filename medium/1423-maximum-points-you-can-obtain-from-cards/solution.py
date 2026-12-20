from typing import List


class Solution:
    def maxScore(self, cardPoints: List[int], k: int) -> int:
        n = len(cardPoints)
        window = n - k  # the cards we leave behind form one contiguous block
        total = sum(cardPoints)
        cur = sum(cardPoints[:window])
        smallest = cur
        for i in range(window, n):
            cur += cardPoints[i] - cardPoints[i - window]
            smallest = min(smallest, cur)
        return total - smallest
