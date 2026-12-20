from bisect import bisect_left
from typing import List


class Solution:
    def findTheDistanceValue(self, arr1: List[int], arr2: List[int], d: int) -> int:
        arr2 = sorted(arr2)
        count = 0
        for x in arr1:
            # First value of arr2 that is >= x - d; x is too close if it is also <= x + d.
            i = bisect_left(arr2, x - d)
            if i == len(arr2) or arr2[i] > x + d:
                count += 1
        return count
