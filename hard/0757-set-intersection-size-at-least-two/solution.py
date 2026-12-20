from typing import List


class Solution:
    def intersectionSizeTwo(self, intervals: List[List[int]]) -> int:
        # By right end ascending; for equal ends the narrower (larger start) first.
        intervals.sort(key=lambda iv: (iv[1], -iv[0]))
        count = 0
        a = b = -1  # the two largest chosen points, a < b
        for s, e in intervals:
            if s > b:  # none of the chosen points is inside: take the two rightmost
                count += 2
                a, b = e - 1, e
            elif s > a:  # only b is inside: take e
                count += 1
                a, b = b, e
        return count
