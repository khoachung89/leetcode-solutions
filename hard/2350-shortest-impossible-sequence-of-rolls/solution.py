from typing import List


class Solution:
    def shortestSequence(self, rolls: List[int], k: int) -> int:
        seen = set()
        complete = 0  # number of blocks that contain every face 1..k
        for r in rolls:
            seen.add(r)
            if len(seen) == k:
                complete += 1
                seen.clear()
        return complete + 1
