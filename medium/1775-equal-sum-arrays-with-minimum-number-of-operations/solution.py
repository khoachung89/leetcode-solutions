from typing import List


class Solution:
    def minOperations(self, nums1: List[int], nums2: List[int]) -> int:
        if 6 * len(nums1) < len(nums2) or 6 * len(nums2) < len(nums1):
            return -1
        s1, s2 = sum(nums1), sum(nums2)
        if s1 > s2:
            nums1, nums2 = nums2, nums1
            s1, s2 = s2, s1
        diff = s2 - s1
        # gain[g] = how many single operations can close the gap by exactly g.
        gain = [0] * 6
        for x in nums1:
            gain[6 - x] += 1  # raise a small-side value to 6
        for y in nums2:
            gain[y - 1] += 1  # lower a big-side value to 1
        ops = 0
        for g in range(5, 0, -1):
            if diff <= 0:
                break
            take = min(gain[g], (diff + g - 1) // g)
            ops += take
            diff -= take * g
        return ops
