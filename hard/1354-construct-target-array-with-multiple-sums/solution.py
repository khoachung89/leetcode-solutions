import heapq
from typing import List


class Solution:
    def isPossible(self, target: List[int]) -> bool:
        # Work backwards: the largest value was the last one written, and it was
        # written as the sum of the whole previous array.
        if len(target) == 1:
            return target[0] == 1
        total = sum(target)
        heap = [-x for x in target]  # max-heap
        heapq.heapify(heap)
        while True:
            x = -heapq.heappop(heap)
            rest = total - x  # sum of all the other values
            if x == 1 or rest == 1:
                return True  # all ones, or [1, x] which is always reachable
            if x <= rest:
                return False  # the previous value would be < 1
            prev = x % rest  # undo many steps at once
            if prev == 0:
                return False
            heapq.heappush(heap, -prev)
            total = rest + prev
