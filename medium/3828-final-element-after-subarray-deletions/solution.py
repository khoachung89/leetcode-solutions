from typing import List


class Solution:
    def finalElement(self, nums: List[int]) -> int:
        # Alice can keep either end at once; whatever she leaves still holds an
        # original end, so Bob can always hold her to the larger end.
        return max(nums[0], nums[-1])
