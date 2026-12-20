from typing import List


class Solution:
    def maxTotalFruits(self, fruits: List[List[int]], startPos: int, k: int) -> int:
        def steps(left: int, right: int) -> int:
            # cover [left, right] from startPos: walk the whole span once,
            # plus the trip from startPos to whichever end is nearer
            return (right - left) + min(abs(startPos - left), abs(right - startPos))

        best = window = 0
        l = 0
        for r, (pos, amount) in enumerate(fruits):
            window += amount
            while l <= r and steps(fruits[l][0], pos) > k:
                window -= fruits[l][1]
                l += 1
            best = max(best, window)
        return best
