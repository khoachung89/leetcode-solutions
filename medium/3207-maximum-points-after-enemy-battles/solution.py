from typing import List


class Solution:
    def maximumPoints(self, enemyEnergies: List[int], currentEnergy: int) -> int:
        low = min(enemyEnergies)
        if currentEnergy < low:
            return 0  # cannot win even one fight, so no points and no absorbing
        # Absorb every enemy except the weakest, then spend everything fighting the weakest.
        return (currentEnergy + sum(enemyEnergies) - low) // low
