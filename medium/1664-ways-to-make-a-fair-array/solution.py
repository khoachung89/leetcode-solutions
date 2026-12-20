from typing import List


class Solution:
    def waysToMakeFair(self, nums: List[int]) -> int:
        even_total = sum(nums[0::2])
        odd_total = sum(nums[1::2])
        left_even = left_odd = 0  # sums of indices before i
        count = 0
        for i, v in enumerate(nums):
            # Elements after i shift left by one, so their parity flips.
            right_even = even_total - left_even - (v if i % 2 == 0 else 0)
            right_odd = odd_total - left_odd - (v if i % 2 == 1 else 0)
            if left_even + right_odd == left_odd + right_even:
                count += 1
            if i % 2 == 0:
                left_even += v
            else:
                left_odd += v
        return count
