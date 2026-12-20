from typing import List


class Solution:
    def combinationSum4(self, nums: List[int], target: int) -> int:
        # ways[t]: number of ordered sequences of nums that add up to t.
        ways = [0] * (target + 1)
        ways[0] = 1
        for t in range(1, target + 1):
            for x in nums:
                if x <= t:
                    ways[t] += ways[t - x]  # sequences whose last element is x
        return ways[target]
