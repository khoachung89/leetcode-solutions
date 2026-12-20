import random
from typing import List


class Solution:
    def __init__(self, n: int, blacklist: List[int]):
        # Draw from the first `bound` numbers only; a blacklisted number below `bound`
        # is sent to an allowed number in the tail bound .. n-1.
        self.bound = n - len(blacklist)
        black = set(blacklist)
        self.remap = {}
        tail = n - 1
        for b in blacklist:
            if b < self.bound:
                while tail in black:
                    tail -= 1
                self.remap[b] = tail
                tail -= 1

    def pick(self) -> int:
        x = random.randrange(self.bound)
        return self.remap.get(x, x)
