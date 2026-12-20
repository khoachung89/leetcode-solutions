from typing import List


class Solution:
    def maximumsSplicedArray(self, nums1: List[int], nums2: List[int]) -> int:
        def best_gain(a: List[int], b: List[int]) -> int:
            # largest sum of (b[i] - a[i]) over a subarray, or 0 for no swap (Kadane)
            best = cur = 0
            for x, y in zip(a, b):
                cur = max(0, cur + y - x)
                best = max(best, cur)
            return best

        return max(sum(nums1) + best_gain(nums1, nums2), sum(nums2) + best_gain(nums2, nums1))
