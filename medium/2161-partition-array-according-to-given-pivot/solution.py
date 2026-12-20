from typing import List


class Solution:
    def pivotArray(self, nums: List[int], pivot: int) -> List[int]:
        n = len(nums)
        result = [pivot] * n  # the middle block is all pivot
        lo, hi = 0, n - 1
        # Smaller values fill from the front reading left to right;
        # larger values fill from the back reading right to left. Both keep order.
        for i in range(n):
            if nums[i] < pivot:
                result[lo] = nums[i]
                lo += 1
            j = n - 1 - i
            if nums[j] > pivot:
                result[hi] = nums[j]
                hi -= 1
        return result
