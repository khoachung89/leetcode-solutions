from typing import List


class Solution:
    def createTargetArray(self, nums: List[int], index: List[int]) -> List[int]:
        target: List[int] = []
        for x, i in zip(nums, index):
            target.insert(i, x)  # shifts everything from position i one step right
        return target
