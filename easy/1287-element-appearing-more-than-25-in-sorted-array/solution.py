from typing import List


class Solution:
    def findSpecialInteger(self, arr: List[int]) -> int:
        n = len(arr)
        step = n // 4
        # A run longer than n / 4 must cover both i and i + n // 4 for some i.
        for i in range(n - step):
            if arr[i] == arr[i + step]:
                return arr[i]
        return arr[0]  # not reached for valid input
