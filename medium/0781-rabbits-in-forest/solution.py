from collections import Counter
from typing import List


class Solution:
    def numRabbits(self, answers: List[int]) -> int:
        # A rabbit answering a belongs to a colour group of exactly a + 1 rabbits.
        # c rabbits giving the same answer a fill ceil(c / (a + 1)) such groups.
        total = 0
        for a, c in Counter(answers).items():
            size = a + 1
            groups = (c + size - 1) // size
            total += groups * size
        return total
