from typing import List


class Solution:
    def findDuplicates(self, nums: List[int]) -> List[int]:
        result = []
        for x in nums:
            v = abs(x)  # the value; its sign may have been flipped by an earlier mark
            if nums[v - 1] < 0:  # slot v - 1 already marked: v seen before
                result.append(v)
            else:
                nums[v - 1] = -nums[v - 1]
        return result
