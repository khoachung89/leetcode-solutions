from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        # one AND over the whole array makes every element equal
        return 0 if all(x == nums[0] for x in nums) else 1
