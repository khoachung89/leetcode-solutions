from typing import List, Tuple


def _top3(cells: List[Tuple[int, int]]) -> List[Tuple[int, int]]:
    # best value per column, then the three best columns
    best = {}
    for v, c in cells:
        if c not in best or v > best[c]:
            best[c] = v
    return sorted(((v, c) for c, v in best.items()), reverse=True)[:3]


class Solution:
    def maximumValueSum(self, board: List[List[int]]) -> int:
        m = len(board)
        rows = [_top3([(v, c) for c, v in enumerate(r)]) for r in board]
        # pre[i]: three best columns (best value per column) over rows 0..i
        pre = [rows[0]]
        for i in range(1, m):
            pre.append(_top3(pre[-1] + rows[i]))
        suf = [None] * m
        suf[m - 1] = rows[m - 1]
        for i in range(m - 2, -1, -1):
            suf[i] = _top3(suf[i + 1] + rows[i])
        best = None
        for i in range(1, m - 1):  # row of the middle rook
            for v2, c2 in rows[i]:
                for v1, c1 in pre[i - 1]:
                    if c1 == c2:
                        continue
                    for v3, c3 in suf[i + 1]:
                        if c3 == c1 or c3 == c2:
                            continue
                        s = v1 + v2 + v3
                        if best is None or s > best:
                            best = s
        return best
