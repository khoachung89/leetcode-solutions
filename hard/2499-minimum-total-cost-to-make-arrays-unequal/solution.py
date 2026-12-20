from typing import List


class Solution:
    def minimumTotalCost(self, nums1: List[int], nums2: List[int]) -> int:
        n = len(nums1)
        freq = {}
        bad = 0
        cost = 0
        for i in range(n):
            if nums1[i] == nums2[i]:
                bad += 1
                cost += i
                freq[nums1[i]] = freq.get(nums1[i], 0) + 1
        # a value filling more than half of the bad slots needs outside helpers
        dom, f = 0, 0
        for v, c in freq.items():
            if c > f:
                dom, f = v, c
        need = 2 * f - bad
        i = 0
        while need > 0 and i < n:
            if nums1[i] != nums2[i] and nums1[i] != dom and nums2[i] != dom:
                cost += i
                need -= 1
            i += 1
        return cost if need <= 0 else -1
