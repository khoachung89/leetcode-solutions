from collections import Counter
from math import gcd
from typing import List


class Solution:
    def hasGroupsSizeX(self, deck: List[int]) -> bool:
        g = 0
        for c in Counter(deck).values():
            g = gcd(g, c)  # a group size must divide every count
        return g >= 2
