from typing import List


class Solution:
    def minSwap(self, nums1: List[int], nums2: List[int]) -> int:
        # keep / swap: fewest swaps so far when position i-1 is left alone / swapped
        keep, swap = 0, 1
        for i in range(1, len(nums1)):
            nkeep = nswap = float("inf")
            if nums1[i - 1] < nums1[i] and nums2[i - 1] < nums2[i]:
                # same choice at i as at i-1 keeps both arrays increasing
                nkeep = min(nkeep, keep)
                nswap = min(nswap, swap + 1)
            if nums1[i - 1] < nums2[i] and nums2[i - 1] < nums1[i]:
                # opposite choice at i and i-1 also works
                nkeep = min(nkeep, swap)
                nswap = min(nswap, keep + 1)
            keep, swap = nkeep, nswap
        return int(min(keep, swap))
