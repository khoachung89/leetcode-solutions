from typing import List


class Solution:
    def sumEvenAfterQueries(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        nums = nums[:]  # work on a copy
        even = sum(x for x in nums if x % 2 == 0)
        res = []
        for val, idx in queries:
            if nums[idx] % 2 == 0:
                even -= nums[idx]  # old value leaves the sum
            nums[idx] += val
            if nums[idx] % 2 == 0:
                even += nums[idx]  # new value joins the sum
            res.append(even)
        return res
