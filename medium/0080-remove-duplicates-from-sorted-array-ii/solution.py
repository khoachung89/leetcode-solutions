from typing import List


class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        k = 0  # nums[:k] is the kept prefix, each value at most twice
        for x in nums:
            # x may be kept unless the two values before the write position both equal x
            if k < 2 or x != nums[k - 2]:
                nums[k] = x
                k += 1
        return k
