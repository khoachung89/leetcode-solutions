from typing import List


class Solution:
    def mergeArrays(self, nums1: List[List[int]], nums2: List[List[int]]) -> List[List[int]]:
        i = j = 0
        result = []
        while i < len(nums1) or j < len(nums2):
            if j == len(nums2) or (i < len(nums1) and nums1[i][0] < nums2[j][0]):
                result.append([nums1[i][0], nums1[i][1]])
                i += 1
            elif i == len(nums1) or nums2[j][0] < nums1[i][0]:
                result.append([nums2[j][0], nums2[j][1]])
                j += 1
            else:
                result.append([nums1[i][0], nums1[i][1] + nums2[j][1]])
                i += 1
                j += 1
        return result
