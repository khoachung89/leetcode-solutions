from typing import List


class Solution:
    def maximumEnergy(self, energy: List[int], k: int) -> int:
        n = len(energy)
        gain = energy[:]  # gain[i]: total collected when starting at i
        for i in range(n - 1 - k, -1, -1):
            gain[i] += gain[i + k]
        return max(gain)
