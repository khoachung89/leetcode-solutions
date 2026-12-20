from collections import Counter
from typing import List


class Solution:
    def rearrangeBarcodes(self, barcodes: List[int]) -> List[int]:
        count = Counter(barcodes)
        n = len(barcodes)
        result = [0] * n
        pos = 0  # fill indexes 0, 2, 4, ... then 1, 3, 5, ...
        # most frequent value first: it fits in the even slots without wrapping
        for value in sorted(count, key=lambda v: (-count[v], v)):
            for _ in range(count[value]):
                result[pos] = value
                pos += 2
                if pos >= n:
                    pos = 1
        return result
