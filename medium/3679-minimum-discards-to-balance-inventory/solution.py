from collections import defaultdict
from typing import List


class Solution:
    def minArrivalsToDiscard(self, arrivals: List[int], w: int, m: int) -> int:
        n = len(arrivals)
        kept = [False] * n
        count = defaultdict(int)  # kept items of each type inside the current window
        discards = 0
        for i, item in enumerate(arrivals):
            # day i - w leaves the window [i - w + 1, i]
            if i >= w and kept[i - w]:
                count[arrivals[i - w]] -= 1
            if count[item] >= m:
                discards += 1
            else:
                count[item] += 1
                kept[i] = True
        return discards
