from typing import List


class Solution:
    def minimumRefill(self, plants: List[int], capacityA: int, capacityB: int) -> int:
        i, j = 0, len(plants) - 1
        a, b = capacityA, capacityB  # water left in each can
        refills = 0
        while i < j:
            if a < plants[i]:
                refills += 1
                a = capacityA
            a -= plants[i]
            if b < plants[j]:
                refills += 1
                b = capacityB
            b -= plants[j]
            i += 1
            j -= 1
        if i == j and max(a, b) < plants[i]:
            refills += 1  # the fuller can (Alice on a tie) still falls short
        return refills
