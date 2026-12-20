from typing import List


class Solution:
    def maximumGood(self, statements: List[List[int]]) -> int:
        n = len(statements)
        best = 0
        for mask in range(1 << n):  # bit i set: person i is assumed good
            good = bin(mask).count("1")
            if good <= best:
                continue
            ok = True
            for i in range(n):
                if not (mask >> i) & 1:
                    continue  # a bad person's words prove nothing
                for j in range(n):
                    s = statements[i][j]
                    if s != 2 and s != (mask >> j) & 1:
                        ok = False
                        break
                if not ok:
                    break
            if ok:
                best = good
        return best
