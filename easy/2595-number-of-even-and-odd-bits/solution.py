from typing import List


class Solution:
    def evenOddBit(self, n: int) -> List[int]:
        counts = [0, 0]
        i = 0
        while n:
            counts[i & 1] += n & 1
            n >>= 1
            i += 1
        return counts
