from typing import List


class Solution:
    def sortByBits(self, arr: List[int]) -> List[int]:
        # Sort by (number of set bits, value).
        return sorted(arr, key=lambda x: (bin(x).count("1"), x))
