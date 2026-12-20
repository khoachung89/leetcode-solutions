from typing import List


class Solution:
    def hIndex(self, citations: List[int]) -> int:
        n = len(citations)
        # count[c] = papers with c citations; anything above n is capped at n
        count = [0] * (n + 1)
        for c in citations:
            count[min(c, n)] += 1
        papers = 0  # papers with at least h citations
        for h in range(n, -1, -1):
            papers += count[h]
            if papers >= h:
                return h
        return 0
