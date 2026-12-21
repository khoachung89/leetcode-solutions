from typing import List


class Solution:
    def minimumSwaps(self, nums: List[int]) -> int:
        zeros = nums.count(0)
        keep = len(nums) - zeros  # the first `keep` slots must end up holding non-zeros
        # every zero inside that prefix needs exactly one swap with a non-zero from the tail
        return sum(1 for i in range(keep) if nums[i] == 0)
