from functools import cmp_to_key
from typing import List


class Solution:
    def minDamage(self, power: int, damage: List[int], health: List[int]) -> int:
        # seconds needed to kill each enemy
        times = [(h + power - 1) // power for h in health]
        order = list(range(len(damage)))
        # exchange argument: a goes before b when damage[a] * times[b] > damage[b] * times[a]
        order.sort(key=cmp_to_key(lambda a, b: damage[b] * times[a] - damage[a] * times[b]))
        total = 0
        elapsed = 0
        for i in order:
            elapsed += times[i]
            total += damage[i] * elapsed  # enemy i keeps hitting until it dies
        return total
