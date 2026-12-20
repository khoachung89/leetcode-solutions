from typing import List


class Solution:
    def findDifference(self, nums1: List[int], nums2: List[int]) -> List[List[int]]:
        set1, set2 = set(nums1), set(nums2)
        # sets drop duplicates, so each value is reported once
        return [[x for x in set1 if x not in set2], [x for x in set2 if x not in set1]]
