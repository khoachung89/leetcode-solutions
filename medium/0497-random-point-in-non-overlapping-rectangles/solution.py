import bisect
import random
from typing import List


class Solution:
    def __init__(self, rects: List[List[int]]):
        self.rects = rects
        # prefix[i] = integer points in rects[0..i]; a rectangle's weight is its point count, not its area.
        self.prefix = []
        total = 0
        for a, b, x, y in rects:
            total += (x - a + 1) * (y - b + 1)
            self.prefix.append(total)

    def pick(self) -> List[int]:
        k = random.randrange(self.prefix[-1])  # one ticket per integer point, 0-based
        i = bisect.bisect_right(self.prefix, k)  # first rectangle whose running count passes k
        a, b, x, _ = self.rects[i]
        offset = k - (self.prefix[i - 1] if i else 0)  # the ticket's rank inside that rectangle
        width = x - a + 1
        return [a + offset % width, b + offset // width]
