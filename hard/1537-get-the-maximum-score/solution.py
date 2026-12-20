from typing import List


class Solution:
    def maxSum(self, nums1: List[int], nums2: List[int]) -> int:
        MOD = 10**9 + 7
        i = j = 0
        sum1 = sum2 = 0  # best path sums since the last common value, per array
        while i < len(nums1) or j < len(nums2):
            if j == len(nums2) or (i < len(nums1) and nums1[i] < nums2[j]):
                sum1 += nums1[i]
                i += 1
            elif i == len(nums1) or nums1[i] > nums2[j]:
                sum2 += nums2[j]
                j += 1
            else:
                # Common value: both paths meet here, keep the better one.
                best = max(sum1, sum2) + nums1[i]
                sum1 = sum2 = best
                i += 1
                j += 1
        # Compare exact sums, take the modulo only at the end.
        return max(sum1, sum2) % MOD
