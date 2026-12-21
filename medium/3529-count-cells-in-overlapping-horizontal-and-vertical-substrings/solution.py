from typing import List


class Solution:
    def countCells(self, grid: List[List[str]], pattern: str) -> int:
        m, n = len(grid), len(grid[0])
        p = len(pattern)

        # KMP failure function of the pattern
        fail = [0] * p
        k = 0
        for i in range(1, p):
            while k and pattern[i] != pattern[k]:
                k = fail[k - 1]
            if pattern[i] == pattern[k]:
                k += 1
            fail[i] = k

        def covered(text: str) -> List[bool]:
            # mark every position that lies inside some occurrence of the pattern
            diff = [0] * (len(text) + 1)
            k = 0
            for i, ch in enumerate(text):
                while k and ch != pattern[k]:
                    k = fail[k - 1]
                if ch == pattern[k]:
                    k += 1
                if k == p:
                    diff[i - p + 1] += 1
                    diff[i + 1] -= 1
                    k = fail[k - 1]
            out, run = [], 0
            for i in range(len(text)):
                run += diff[i]
                out.append(run > 0)
            return out

        horizontal = covered("".join(grid[r][c] for r in range(m) for c in range(n)))
        vertical = covered("".join(grid[r][c] for c in range(n) for r in range(m)))
        return sum(
            1
            for r in range(m)
            for c in range(n)
            if horizontal[r * n + c] and vertical[c * m + r]
        )
