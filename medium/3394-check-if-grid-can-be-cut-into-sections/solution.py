from typing import List


class Solution:
    def checkValidCuts(self, n: int, rectangles: List[List[int]]) -> bool:
        def two_gaps(intervals: List[tuple]) -> bool:
            intervals.sort()
            gaps = 0
            reach = intervals[0][1]
            for start, finish in intervals[1:]:
                if start >= reach:  # a cut line fits at `start`
                    gaps += 1
                    if gaps == 2:
                        return True
                reach = max(reach, finish)
            return False

        xs = [(r[0], r[2]) for r in rectangles]
        ys = [(r[1], r[3]) for r in rectangles]
        return two_gaps(xs) or two_gaps(ys)
