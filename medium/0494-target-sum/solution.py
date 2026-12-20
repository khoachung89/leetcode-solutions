from typing import List


class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        total = sum(nums)
        # P - N = target and P + N = total, so the plus-set must sum to (total + target) / 2
        if abs(target) > total or (total + target) % 2:
            return 0
        goal = (total + target) // 2
        ways = [0] * (goal + 1)
        ways[0] = 1
        for x in nums:
            for s in range(goal, x - 1, -1):  # backwards: each number used at most once
                ways[s] += ways[s - x]
        return ways[goal]
