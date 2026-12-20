from typing import List


class Solution:
    def maxStrength(self, nums: List[int]) -> int:
        if len(nums) == 1:
            return nums[0]
        negatives = sorted(x for x in nums if x < 0)
        chosen = [x for x in nums if x > 0]
        if len(negatives) % 2 == 1:
            negatives.pop()  # drop the negative closest to zero
        chosen += negatives
        if not chosen:
            return 0  # only zeros (and maybe one negative) are left: pick a zero
        product = 1
        for x in chosen:
            product *= x
        return product
