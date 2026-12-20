from typing import List


class Solution:
    def peakIndexInMountainArray(self, arr: List[int]) -> int:
        lo, hi = 0, len(arr) - 1
        # invariant: the peak lies in [lo, hi]
        while lo < hi:
            mid = (lo + hi) // 2
            if arr[mid] < arr[mid + 1]:
                lo = mid + 1  # still climbing: the peak is to the right
            else:
                hi = mid  # descending (or at the peak): the peak is mid or to the left
        return lo
