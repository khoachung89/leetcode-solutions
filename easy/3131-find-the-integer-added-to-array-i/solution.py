from typing import List


class Solution:
    def addedInteger(self, nums1: List[int], nums2: List[int]) -> int:
        # adding x shifts every value, so it shifts the minimum too
        return min(nums2) - min(nums1)
