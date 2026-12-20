from typing import List


class Solution:
    def replaceElements(self, arr: List[int]) -> List[int]:
        best = -1  # largest value seen to the right; -1 for the last position
        for i in range(len(arr) - 1, -1, -1):
            arr[i], best = best, max(best, arr[i])
        return arr
