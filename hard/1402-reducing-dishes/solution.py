from typing import List


class Solution:
    def maxSatisfaction(self, satisfaction: List[int]) -> int:
        # Take dishes from the most satisfying down. Adding a dish to the front of the chosen
        # set shifts every chosen dish one slot later, so the total grows by the sum of the
        # chosen values (new one included). Keep going while that sum is positive.
        satisfaction.sort(reverse=True)
        total = suffix = 0
        for s in satisfaction:
            suffix += s
            if suffix <= 0:
                break
            total += suffix
        return total
