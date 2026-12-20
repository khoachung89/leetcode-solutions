from typing import List


class Solution:
    def findLengthOfShortestSubarray(self, arr: List[int]) -> int:
        n = len(arr)
        left = 0  # arr[0..left] is non-decreasing
        while left + 1 < n and arr[left] <= arr[left + 1]:
            left += 1
        if left == n - 1:
            return 0
        right = n - 1  # arr[right..n-1] is non-decreasing
        while right > 0 and arr[right - 1] <= arr[right]:
            right -= 1
        best = min(n - left - 1, right)  # keep only the prefix, or only the suffix
        j = right
        for i in range(left + 1):
            while j < n and arr[j] < arr[i]:
                j += 1
            best = min(best, j - i - 1)  # keep arr[0..i] and arr[j..]
        return best
