from typing import Dict, List


class Solution:
    def findRotateSteps(self, ring: str, key: str) -> int:
        n = len(ring)
        positions: Dict[str, List[int]] = {}
        for i, ch in enumerate(ring):
            positions.setdefault(ch, []).append(i)

        # cost[p] = fewest rotations to have spelled the key so far with ring
        # position p at 12 o'clock. Before any letter, only position 0 is there.
        cost = {0: 0}
        for ch in key:
            next_cost = {}
            for j in positions[ch]:
                best = float("inf")
                for p, c in cost.items():
                    d = abs(p - j)
                    best = min(best, c + min(d, n - d))  # turn the shorter way round
                next_cost[j] = best
            cost = next_cost
        return min(cost.values()) + len(key)  # one button press per letter
