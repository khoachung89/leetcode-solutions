from typing import List


class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        k = 0  # next slot for a kept value
        for x in nums:
            if x != val:
                nums[k] = x
                k += 1
        return k
