from typing import List


class Solution:
    def minimumOperations(self, nums: List[int]) -> int:
        seen = set()
        for i in range(len(nums) - 1, -1, -1):
            if nums[i] in seen:
                # nums[0..i] must all be removed, three at a time
                return i // 3 + 1
            seen.add(nums[i])
        return 0
