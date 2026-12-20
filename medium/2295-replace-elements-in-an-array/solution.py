from typing import List


class Solution:
    def arrayChange(self, nums: List[int], operations: List[List[int]]) -> List[int]:
        nums = list(nums)
        where = {x: i for i, x in enumerate(nums)}  # value -> index (values stay distinct)
        for old, new in operations:
            i = where.pop(old)
            nums[i] = new
            where[new] = i
        return nums
