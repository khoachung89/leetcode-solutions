from typing import List


class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        result = [[]]
        for x in nums:
            # every subset so far, once without x (kept) and once with x (added)
            result += [subset + [x] for subset in result]
        return result
