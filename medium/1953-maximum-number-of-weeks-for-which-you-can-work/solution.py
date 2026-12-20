from typing import List


class Solution:
    def numberOfWeeks(self, milestones: List[int]) -> int:
        total = sum(milestones)
        biggest = max(milestones)
        rest = total - biggest
        # the largest project can be interleaved with the others only if
        # it has at most one more milestone than all the others together
        if biggest <= rest + 1:
            return total
        return 2 * rest + 1
