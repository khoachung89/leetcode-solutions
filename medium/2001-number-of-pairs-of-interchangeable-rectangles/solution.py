from math import gcd
from typing import List


class Solution:
    def interchangeableRectangles(self, rectangles: List[List[int]]) -> int:
        seen = {}  # reduced (w, h) -> how many rectangles so far
        pairs = 0
        for w, h in rectangles:
            g = gcd(w, h)
            key = (w // g, h // g)
            c = seen.get(key, 0)
            pairs += c  # this rectangle pairs with every earlier one of the same ratio
            seen[key] = c + 1
        return pairs
