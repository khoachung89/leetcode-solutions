from typing import List


class Solution:
    def wateringPlants(self, plants: List[int], capacity: int) -> int:
        steps = 0
        water = capacity
        for i, need in enumerate(plants):
            if water < need:
                # Walk back from i - 1 to the river (i steps) and back to i - 1 (i steps).
                steps += 2 * i
                water = capacity
            steps += 1  # the step from i - 1 to i
            water -= need
        return steps
