from typing import List


class Solution:
    def minDominoRotations(self, tops: List[int], bottoms: List[int]) -> int:
        # The common value must appear on the first domino, so only two candidates exist.
        def cost(target: int) -> int:
            rot_top = rot_bottom = 0  # rotations to make the top row / bottom row all target
            for t, b in zip(tops, bottoms):
                if t != target and b != target:
                    return -1
                if t != target:
                    rot_top += 1
                elif b != target:
                    rot_bottom += 1
            return min(rot_top, rot_bottom)

        best = -1
        for cand in {tops[0], bottoms[0]}:
            c = cost(cand)
            if c != -1 and (best == -1 or c < best):
                best = c
        return best
