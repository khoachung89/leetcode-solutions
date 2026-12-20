from typing import List


class Solution:
    def findKthPositive(self, arr: List[int], k: int) -> int:
        # Before index i, arr[i] - (i + 1) positive numbers are missing.
        lo, hi = 0, len(arr)
        while lo < hi:
            mid = (lo + hi) // 2
            if arr[mid] - mid - 1 < k:
                lo = mid + 1
            else:
                hi = mid
        # lo elements of arr lie below the answer, so it is k + lo.
        return lo + k
