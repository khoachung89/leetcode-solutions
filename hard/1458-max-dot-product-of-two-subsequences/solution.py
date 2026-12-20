from typing import List


class Solution:
    def maxDotProduct(self, nums1: List[int], nums2: List[int]) -> int:
        m = len(nums2)
        neg_inf = float("-inf")
        # prev[j] = best product using nums1[:i] and nums2[:j] with at least one pair (or -inf).
        prev = [neg_inf] * (m + 1)
        for a in nums1:
            cur = [neg_inf] * (m + 1)
            for j in range(1, m + 1):
                pair = a * nums2[j - 1]
                cur[j] = max(
                    pair + max(prev[j - 1], 0),  # pair a with nums2[j-1], extend or start fresh
                    prev[j],  # skip a
                    cur[j - 1],  # skip nums2[j-1]
                )
            prev = cur
        return prev[m]
