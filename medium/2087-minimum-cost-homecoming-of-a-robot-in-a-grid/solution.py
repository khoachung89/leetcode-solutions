from typing import List


class Solution:
    def minCost(self, startPos: List[int], homePos: List[int], rowCosts: List[int], colCosts: List[int]) -> int:
        r, c = startPos
        r1, c1 = homePos
        cost = 0
        # Every path must enter each row strictly after r0 up to r1 (same for columns),
        # and the straight path enters each exactly once.
        while r != r1:
            r += 1 if r1 > r else -1
            cost += rowCosts[r]
        while c != c1:
            c += 1 if c1 > c else -1
            cost += colCosts[c]
        return cost
