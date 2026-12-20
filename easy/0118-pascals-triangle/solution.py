from typing import List


class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        rows = [[1]]
        for _ in range(1, numRows):
            prev = rows[-1]
            row = [1] * (len(prev) + 1)
            # Each inner entry is the sum of the two entries just above it.
            for j in range(1, len(prev)):
                row[j] = prev[j - 1] + prev[j]
            rows.append(row)
        return rows[:numRows]
