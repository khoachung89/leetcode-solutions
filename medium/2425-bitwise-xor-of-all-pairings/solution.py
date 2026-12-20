from typing import List


class Solution:
    def xorAllNums(self, nums1: List[int], nums2: List[int]) -> int:
        # Each nums1[i] appears len(nums2) times, each nums2[j] len(nums1) times;
        # an even count cancels out under XOR.
        result = 0
        if len(nums2) % 2 == 1:
            for x in nums1:
                result ^= x
        if len(nums1) % 2 == 1:
            for y in nums2:
                result ^= y
        return result
