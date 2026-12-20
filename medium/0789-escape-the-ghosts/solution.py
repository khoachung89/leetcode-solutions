from typing import List


class Solution:
    def escapeGhosts(self, ghosts: List[List[int]], target: List[int]) -> bool:
        mine = abs(target[0]) + abs(target[1])
        # A ghost that reaches the target no later than us can simply wait there.
        return all(abs(gx - target[0]) + abs(gy - target[1]) > mine for gx, gy in ghosts)
