from typing import List


class Solution:
    def targetIndices(self, nums: List[int], target: int) -> List[int]:
        # After sorting, the copies of target sit right after every smaller value.
        less = sum(1 for x in nums if x < target)
        equal = sum(1 for x in nums if x == target)
        return list(range(less, less + equal))
