from typing import List


class Solution:
    def maximumBags(self, capacity: List[int], rocks: List[int], additionalRocks: int) -> int:
        need = sorted(c - r for c, r in zip(capacity, rocks))
        full = 0
        for x in need:  # cheapest bags first
            if x > additionalRocks:
                break
            additionalRocks -= x
            full += 1
        return full
