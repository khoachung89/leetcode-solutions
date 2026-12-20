from typing import List


class Solution:
    def matrixSumQueries(self, n: int, queries: List[List[int]]) -> int:
        rows_done, cols_done = set(), set()
        total = 0
        # walking backwards, the first write to a line is the one that survives
        for kind, index, val in reversed(queries):
            if kind == 0:
                if index not in rows_done:
                    rows_done.add(index)
                    total += val * (n - len(cols_done))  # cells not overwritten by later columns
            else:
                if index not in cols_done:
                    cols_done.add(index)
                    total += val * (n - len(rows_done))
        return total
