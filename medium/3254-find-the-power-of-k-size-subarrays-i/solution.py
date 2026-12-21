from typing import List


class Solution:
    def resultsArray(self, nums: List[int], k: int) -> List[int]:
        # run = length of the run of +1 steps that ends at index i
        res = []
        run = 0
        for i, x in enumerate(nums):
            run = run + 1 if i > 0 and x == nums[i - 1] + 1 else 1
            if i >= k - 1:
                res.append(x if run >= k else -1)
        return res
