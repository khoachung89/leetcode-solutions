from collections import deque
from typing import List


class Solution:
    def maxCandies(self, status: List[int], candies: List[int], keys: List[List[int]],
                   containedBoxes: List[List[int]], initialBoxes: List[int]) -> int:
        n = len(status)
        has_box = [False] * n   # we hold the box
        can_open = [s == 1 for s in status]  # open already, or we hold its key
        opened = [False] * n    # already pushed to the queue (opened once)
        queue = deque()

        def try_open(b: int) -> None:
            if has_box[b] and can_open[b] and not opened[b]:
                opened[b] = True
                queue.append(b)

        for b in initialBoxes:
            has_box[b] = True
            try_open(b)
        total = 0
        while queue:
            b = queue.popleft()
            total += candies[b]
            for k in keys[b]:          # a key may unlock a box we already hold
                can_open[k] = True
                try_open(k)
            for inner in containedBoxes[b]:  # a found box may already be unlockable
                has_box[inner] = True
                try_open(inner)
        return total
