from typing import List


class Solution:
    def minDifference(self, n: int, k: int) -> List[int]:
        best: List[int] = []
        best_diff = [n + 1]
        cur: List[int] = []

        def go(rem: int, parts: int, low: int) -> None:
            # factors are chosen in non-decreasing order, each at least `low`
            if parts == 1:
                if rem >= low:
                    smallest = cur[0] if cur else rem
                    if rem - smallest < best_diff[0]:
                        best_diff[0] = rem - smallest
                        best[:] = cur + [rem]
                return
            f = low
            while f ** parts <= rem:
                if rem % f == 0:
                    cur.append(f)
                    go(rem // f, parts - 1, f)
                    cur.pop()
                f += 1

        go(n, k, 1)
        return best
