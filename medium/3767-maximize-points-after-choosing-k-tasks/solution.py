from typing import List


class Solution:
    def maxPoints(self, technique1: List[int], technique2: List[int], k: int) -> int:
        # Gain of switching a task from technique 2 to technique 1.
        gains = sorted((a - b for a, b in zip(technique1, technique2)), reverse=True)
        total = sum(technique2)
        for i, g in enumerate(gains):
            if i < k or g > 0:
                total += g
        return total
