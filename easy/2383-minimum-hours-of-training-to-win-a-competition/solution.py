from typing import List


class Solution:
    def minNumberOfHours(self, initialEnergy: int, initialExperience: int,
                         energy: List[int], experience: List[int]) -> int:
        # Energy only goes down, so we just need strictly more than the total drain.
        hours = max(0, sum(energy) + 1 - initialEnergy)
        # Experience grows after each win, so check each opponent in order.
        exp = initialExperience
        for e in experience:
            if exp <= e:
                hours += e + 1 - exp
                exp = e + 1
            exp += e
        return hours
