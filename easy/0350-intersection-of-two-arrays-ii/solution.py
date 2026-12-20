from typing import List


class Solution:
    def intersect(self, nums1: List[int], nums2: List[int]) -> List[int]:
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1  # count the shorter array
        count = {}
        for x in nums1:
            count[x] = count.get(x, 0) + 1
        ans = []
        for x in nums2:
            if count.get(x, 0) > 0:
                ans.append(x)
                count[x] -= 1  # use up one copy
        return ans
