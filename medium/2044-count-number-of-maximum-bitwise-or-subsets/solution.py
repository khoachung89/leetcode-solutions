from typing import List


class Solution:
    def countMaxOrSubsets(self, nums: List[int]) -> int:
        target = 0
        for x in nums:
            target |= x  # the OR of everything is the largest possible OR

        def dfs(i: int, current: int) -> int:
            if current == target:
                # every way of choosing among the rest keeps the OR at target
                return 1 << (len(nums) - i)
            if i == len(nums):
                return 0
            return dfs(i + 1, current | nums[i]) + dfs(i + 1, current)

        return dfs(0, 0)
