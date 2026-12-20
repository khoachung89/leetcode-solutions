from typing import List


class Solution:
    def maximizeGreatness(self, nums: List[int]) -> int:
        arr = sorted(nums)
        matched = 0
        for x in arr:
            if x > arr[matched]:
                matched += 1
        return matched
