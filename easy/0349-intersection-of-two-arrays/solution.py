from typing import List


class Solution:
    def intersection(self, nums1: List[int], nums2: List[int]) -> List[int]:
        seen = set(nums1)
        ans = []
        for x in nums2:
            if x in seen:
                ans.append(x)
                seen.remove(x)  # report each common value only once
        return ans
