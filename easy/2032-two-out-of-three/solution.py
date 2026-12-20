from typing import List


class Solution:
    def twoOutOfThree(self, nums1: List[int], nums2: List[int], nums3: List[int]) -> List[int]:
        mask = {}  # value -> bitmask of the arrays that contain it
        for bit, arr in enumerate((nums1, nums2, nums3)):
            for v in arr:
                mask[v] = mask.get(v, 0) | (1 << bit)
        return [v for v, m in mask.items() if bin(m).count("1") >= 2]
