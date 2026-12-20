from typing import List


class Solution:
    def findClosestElements(self, arr: List[int], k: int, x: int) -> List[int]:
        # Binary search the start of the length-k window, lo in [0, n - k].
        lo, hi = 0, len(arr) - k
        while lo < hi:
            mid = (lo + hi) // 2
            # If arr[mid] is farther from x than arr[mid + k], the window must start right of mid.
            if x - arr[mid] > arr[mid + k] - x:
                lo = mid + 1
            else:
                hi = mid
        return arr[lo:lo + k]
