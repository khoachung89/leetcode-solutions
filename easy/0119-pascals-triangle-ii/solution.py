from typing import List


class Solution:
    def getRow(self, rowIndex: int) -> List[int]:
        row = [1] * (rowIndex + 1)
        for i in range(2, rowIndex + 1):
            # Turn row i-1 into row i in place. Going right to left means
            # row[j - 1] is still the old value when row[j] needs it.
            for j in range(i - 1, 0, -1):
                row[j] += row[j - 1]
        return row
