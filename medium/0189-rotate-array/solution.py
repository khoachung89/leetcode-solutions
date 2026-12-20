from typing import List


class Solution:
    def rotate(self, nums: List[int], k: int) -> None:
        # Rotating right by k = reverse all, then reverse the first k
        # and the remaining n - k separately.
        n = len(nums)
        k %= n

        def reverse(lo: int, hi: int) -> None:
            while lo < hi:
                nums[lo], nums[hi] = nums[hi], nums[lo]
                lo += 1
                hi -= 1

        reverse(0, n - 1)
        reverse(0, k - 1)
        reverse(k, n - 1)
