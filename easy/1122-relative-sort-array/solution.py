from typing import List


class Solution:
    def relativeSortArray(self, arr1: List[int], arr2: List[int]) -> List[int]:
        count = [0] * 1001  # values lie in 0..1000
        for x in arr1:
            count[x] += 1
        result = []
        for x in arr2:  # first the values of arr2, in arr2's order
            result.extend([x] * count[x])
            count[x] = 0
        for x in range(1001):  # then the leftovers in ascending order
            result.extend([x] * count[x])
        return result
