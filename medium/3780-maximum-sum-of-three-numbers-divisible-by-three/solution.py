from typing import List


class Solution:
    def maximumSum(self, nums: List[int]) -> int:
        groups = [[], [], []]
        for x in nums:
            groups[x % 3].append(x)
        for g in groups:
            g.sort(reverse=True)
        best = 0
        for r in range(3):
            if len(groups[r]) >= 3:
                best = max(best, sum(groups[r][:3]))
        if all(groups):
            best = max(best, groups[0][0] + groups[1][0] + groups[2][0])
        return best
