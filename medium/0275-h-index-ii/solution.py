from typing import List


class Solution:
    def hIndex(self, citations: List[int]) -> int:
        # citations is sorted ascending. Find the first index i with
        # citations[i] >= n - i; then the n - i papers from i on all qualify.
        n = len(citations)
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            if citations[mid] >= n - mid:
                hi = mid
            else:
                lo = mid + 1
        return n - lo
