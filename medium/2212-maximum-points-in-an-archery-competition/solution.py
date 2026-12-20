from typing import List


class Solution:
    def maximumBobPoints(self, numArrows: int, aliceArrows: List[int]) -> List[int]:
        best_score, best_mask = -1, 0
        # each mask is a set of sections Bob wins; winning section k costs aliceArrows[k] + 1
        for mask in range(1 << 12):
            cost = score = 0
            for k in range(12):
                if mask >> k & 1:
                    cost += aliceArrows[k] + 1
                    score += k
            if cost <= numArrows and score > best_score:
                best_score, best_mask = score, mask
        bob = [0] * 12
        left = numArrows
        for k in range(12):
            if best_mask >> k & 1:
                bob[k] = aliceArrows[k] + 1
                left -= bob[k]
        bob[0] += left  # spare arrows go anywhere; section 0 scores nothing
        return bob
