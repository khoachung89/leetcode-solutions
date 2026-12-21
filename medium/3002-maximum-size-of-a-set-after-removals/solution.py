from typing import List


class Solution:
    def maximumSetSize(self, nums1: List[int], nums2: List[int]) -> int:
        half = len(nums1) // 2
        s1, s2 = set(nums1), set(nums2)
        common = len(s1 & s2)
        only1 = min(len(s1) - common, half)  # values only nums1 can contribute
        only2 = min(len(s2) - common, half)  # values only nums2 can contribute
        # the shared values fill whatever room is left
        return min(only1 + only2 + common, 2 * half)
