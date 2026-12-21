from typing import List


class Solution:
    def aggregateTimeSeries(self, series1: List[List[int]], series2: List[List[int]]) -> List[List[int]]:
        # Merge the two sorted timestamp lists. Pointer i (j) always sits on the first entry of
        # series1 (series2) whose timestamp is >= the current one, which is exactly the entry whose
        # value a missing timestamp borrows; past the end the value is 0.
        res = []
        i = j = 0
        n1, n2 = len(series1), len(series2)
        while i < n1 or j < n2:
            t1 = series1[i][0] if i < n1 else None
            t2 = series2[j][0] if j < n2 else None
            if t2 is None or (t1 is not None and t1 < t2):
                t = t1
            else:
                t = t2
            v1 = series1[i][1] if i < n1 else 0
            v2 = series2[j][1] if j < n2 else 0
            res.append([t, v1 + v2])
            if i < n1 and series1[i][0] == t:
                i += 1
            if j < n2 and series2[j][0] == t:
                j += 1
        return res
