from typing import List


class Solution:
    def luckyNumbers(self, matrix: List[List[int]]) -> List[int]:
        row_mins = {min(row) for row in matrix}
        col_maxes = {max(col) for col in zip(*matrix)}
        # Values are distinct, so a value that is both a row minimum and a column maximum is lucky.
        return [v for v in row_mins if v in col_maxes]
