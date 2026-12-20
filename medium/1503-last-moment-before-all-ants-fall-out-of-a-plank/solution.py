from typing import List


class Solution:
    def getLastMoment(self, n: int, left: List[int], right: List[int]) -> int:
        # Two ants that meet and turn around look exactly like two ants that walk through each
        # other, so every ant simply walks straight to its own end.
        last = 0
        for p in left:
            last = max(last, p)
        for p in right:
            last = max(last, n - p)
        return last
