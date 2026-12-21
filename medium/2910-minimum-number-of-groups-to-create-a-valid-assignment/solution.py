from collections import Counter
from typing import List


class Solution:
    def minGroupsForValidAssignment(self, balls: List[int]) -> int:
        freqs = list(Counter(balls).values())
        for k in range(min(freqs), 0, -1):  # k = the smaller of the two allowed sizes
            total = 0
            for f in freqs:
                g = -(-f // (k + 1))  # fewest groups of size at most k + 1
                if g * k > f:  # f cannot be cut into g parts of size k or k + 1
                    break
                total += g
            else:
                return total
        return len(balls)  # not reached: k = 1 always works
