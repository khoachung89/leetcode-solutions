from bisect import bisect_left
from typing import List


class Solution:
    def maxEnvelopes(self, envelopes: List[List[int]]) -> int:
        # Width ascending; for equal widths, height descending so that two
        # envelopes of the same width can never both join an increasing run.
        envelopes.sort(key=lambda e: (e[0], -e[1]))
        # tails[k] = smallest last height of a strictly increasing run of length k + 1.
        tails = []
        for _, h in envelopes:
            i = bisect_left(tails, h)
            if i == len(tails):
                tails.append(h)
            else:
                tails[i] = h
        return len(tails)
