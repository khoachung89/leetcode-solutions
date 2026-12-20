from bisect import bisect_right
from typing import List


class Solution:
    def answerQueries(self, nums: List[int], queries: List[int]) -> List[int]:
        prefix = []
        total = 0
        for x in sorted(nums):
            total += x
            prefix.append(total)
        # number of prefix sums that are <= q
        return [bisect_right(prefix, q) for q in queries]
