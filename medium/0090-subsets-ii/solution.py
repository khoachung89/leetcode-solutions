from typing import List


class Solution:
    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:
        nums.sort()  # equal values become neighbours
        result = []
        path = []

        def backtrack(start: int) -> None:
            result.append(path[:])  # every partial choice is a subset
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i - 1]:
                    continue  # same value already tried at this position
                path.append(nums[i])
                backtrack(i + 1)
                path.pop()

        backtrack(0)
        return result
