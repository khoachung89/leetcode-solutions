from typing import List


class Solution:
    def countElements(self, nums: List[int], k: int) -> int:
        n = len(nums)
        if k == 0:
            return n
        a = sorted(nums)
        # The k-th largest value: an element qualifies exactly when it is smaller than it.
        pivot = a[n - k]
        return sum(1 for x in a if x < pivot)
