from typing import List


class Solution:
    def checkEqualPartitions(self, nums: List[int], target: int) -> bool:
        n = len(nums)
        full = (1 << n) - 1

        def product_is_target(mask: int) -> bool:
            p = 1
            for i in range(n):
                if mask >> i & 1:
                    p *= nums[i]
                    if p > target:  # stop early, the product only grows
                        return False
            return p == target

        for mask in range(1, full):
            if product_is_target(mask) and product_is_target(full ^ mask):
                return True
        return False
