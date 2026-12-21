from typing import List


class Solution:
    def minCost(self, nums: List[int]) -> int:
        n = len(nums)
        total = nums[0] + nums[-1]  # the two ends always pay
        neg_sum = 0
        neg_count = 0
        max_neg = None      # negative value closest to zero
        min_non_neg = None  # smallest value >= 0
        for x in nums[1:n - 1]:
            if x < 0:
                neg_sum += x
                neg_count += 1
                if max_neg is None or x > max_neg:
                    max_neg = x
            elif min_non_neg is None or x < min_non_neg:
                min_non_neg = x
        # Interior endpoints must come in pairs: take every negative, then fix the parity.
        extra = neg_sum
        if neg_count % 2 == 1:
            extra = neg_sum - max_neg
            if min_non_neg is not None:
                extra = min(extra, neg_sum + min_non_neg)
        return total + extra
