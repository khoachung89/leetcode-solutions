from typing import List


class Solution:
    def maximumEvenSplit(self, finalSum: int) -> List[int]:
        if finalSum % 2:
            return []
        parts = []
        nxt = 2
        # take 2, 4, 6, ... while the rest can still hold the next one
        while finalSum >= nxt:
            parts.append(nxt)
            finalSum -= nxt
            nxt += 2
        # the leftover is smaller than nxt; adding it to the largest part keeps parts distinct
        parts[-1] += finalSum
        return parts
