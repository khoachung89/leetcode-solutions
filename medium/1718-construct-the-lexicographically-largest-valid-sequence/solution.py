from typing import List


class Solution:
    def constructDistancedSequence(self, n: int) -> List[int]:
        size = 2 * n - 1
        res = [0] * size
        used = [False] * (n + 1)

        def place(i: int) -> bool:
            while i < size and res[i]:
                i += 1  # skip cells already filled by an earlier number's second copy
            if i == size:
                return True
            for v in range(n, 0, -1):  # largest first gives the lexicographically largest result
                if used[v]:
                    continue
                j = i + v if v > 1 else i
                if j >= size or res[j]:
                    continue
                used[v] = True
                res[i] = res[j] = v
                if place(i + 1):
                    return True
                used[v] = False
                res[i] = res[j] = 0
            return False

        place(0)
        return res
