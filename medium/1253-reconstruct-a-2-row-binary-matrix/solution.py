from typing import List


class Solution:
    def reconstructMatrix(self, upper: int, lower: int, colsum: List[int]) -> List[List[int]]:
        # A column with sum 2 has no choice: both rows get a 1. Settle those first.
        twos = colsum.count(2)
        up, lo = upper - twos, lower - twos  # what each row still needs from the 1-columns
        if up < 0 or lo < 0 or up + lo != colsum.count(1):
            return []
        res = [[0] * len(colsum), [0] * len(colsum)]
        for j, c in enumerate(colsum):
            if c == 2:
                res[0][j] = res[1][j] = 1
            elif c == 1:
                # any split of the 1-columns works, as long as the counts are right
                if up > 0:
                    res[0][j] = 1
                    up -= 1
                else:
                    res[1][j] = 1
        return res
