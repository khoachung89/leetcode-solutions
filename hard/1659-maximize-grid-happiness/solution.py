from functools import lru_cache


class Solution:
    def getMaxGridHappiness(self, m: int, n: int, introvertsCount: int, extrovertsCount: int) -> int:
        # Cell states: 0 empty, 1 introvert, 2 extrovert.
        base = [0, 120, 40]
        # pair[a][b]: total change for both people when a and b are neighbours.
        pair = [[0, 0, 0], [0, -60, -10], [0, -10, 40]]
        top = 3 ** (n - 1)
        full = 3 ** n
        cells = m * n

        @lru_cache(maxsize=None)
        def dfs(pos: int, mask: int, ic: int, ec: int) -> int:
            # mask holds the last n cells in base 3; the oldest digit is the cell above.
            if pos == cells or (ic == 0 and ec == 0):
                return 0
            up = mask // top
            left = mask % 3 if pos % n else 0
            best = dfs(pos + 1, (mask * 3) % full, ic, ec)  # leave empty
            for t, rest_i, rest_e in ((1, ic - 1, ec), (2, ic, ec - 1)):
                if rest_i < 0 or rest_e < 0:
                    continue
                gain = base[t] + pair[t][up] + pair[t][left]
                best = max(best, gain + dfs(pos + 1, (mask * 3 + t) % full, rest_i, rest_e))
            return best

        return dfs(0, 0, introvertsCount, extrovertsCount)
