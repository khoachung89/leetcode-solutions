from collections import defaultdict
from typing import List


class Solution:
    def tupleSameProduct(self, nums: List[int]) -> int:
        pairs_by_product = defaultdict(int)
        result = 0
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                p = nums[i] * nums[j]
                # every earlier pair with the same product forms 8 ordered tuples with this one
                result += 8 * pairs_by_product[p]
                pairs_by_product[p] += 1
        return result
