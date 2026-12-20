from typing import List


class Solution:
    def validMountainArray(self, arr: List[int]) -> bool:
        n = len(arr)
        i = 0
        while i + 1 < n and arr[i] < arr[i + 1]:  # climb while strictly increasing
            i += 1
        if i == 0 or i == n - 1:  # no way up, or no way down
            return False
        while i + 1 < n and arr[i] > arr[i + 1]:  # descend while strictly decreasing
            i += 1
        return i == n - 1
