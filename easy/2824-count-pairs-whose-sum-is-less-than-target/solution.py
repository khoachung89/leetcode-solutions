from typing import List


class Solution:
    def countPairs(self, nums: List[int], target: int) -> int:
        a = sorted(nums)
        lo, hi = 0, len(a) - 1
        count = 0
        while lo < hi:
            if a[lo] + a[hi] < target:
                # a[lo] pairs with every index in lo+1..hi.
                count += hi - lo
                lo += 1
            else:
                hi -= 1
        return count
