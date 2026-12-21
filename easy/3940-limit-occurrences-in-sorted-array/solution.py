from typing import List


class Solution:
    def limitOccurrences(self, nums: List[int], k: int) -> List[int]:
        # in-place write pointer: keep nums[i] unless it would be the (k+1)-th copy
        w = 0
        for x in nums:
            # the array is sorted, so the k-th kept item back equals x exactly when x already has k copies
            if w < k or nums[w - k] != x:
                nums[w] = x
                w += 1
        return nums[:w]
